// Conversor mínimo de HTML a Markdown para las páginas que no tienen una versión
// Markdown armada a mano (ver src/lib/agentes.ts). Trabaja sobre el HTML que
// renderiza el propio sitio, así el Markdown nunca se desactualiza respecto de la página.

const ENTIDADES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', iquest: '¿', iexcl: '¡',
}

function decodificar(texto: string): string {
  return texto.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === '#') {
      const cp = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : m
    }
    return ENTIDADES[e.toLowerCase()] ?? m
  })
}

const sinTags = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

function urlAbsoluta(href: string, base: string): string | null {
  if (/^(javascript|data):/i.test(href)) return null
  try {
    return new URL(decodificar(href), base).toString()
  } catch {
    return null
  }
}

export function tituloHtml(html: string): string | null {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return m ? decodificar(sinTags(m[1])) : null
}

/** Convierte el contenido principal (<main>) de una página HTML a Markdown. */
export function htmlAMarkdown(html: string, baseUrl: string): string {
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html

  let s = main
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|iframe|template|button|select|textarea)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<(img|input|link|meta)\b[^>]*>/gi, ' ')

  // Enlaces: [texto](url absoluta)
  s = s.replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href: string, interior: string) => {
    const texto = sinTags(interior)
    if (!texto) return ' '
    const url = urlAbsoluta(href, baseUrl)
    return url ? ` [${texto}](${url}) ` : ` ${texto} `
  })

  // Títulos
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, nivel: string, interior: string) => {
    const texto = sinTags(interior)
    return texto ? `\n\n${'#'.repeat(Number(nivel))} ${texto}\n\n` : '\n'
  })

  s = s
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, interior: string) => {
      const texto = sinTags(interior)
      return texto ? `**${texto}**` : ''
    })
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|section|article|ul|ol|li|table|tr|header|footer|form|label)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')

  return decodificar(s)
    .split('\n')
    .map(linea => linea.replace(/[ \t ]+/g, ' ').trim())
    .filter(linea => linea !== '-')
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
