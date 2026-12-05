// Versión Markdown de las páginas públicas para agentes de IA.
// No se enlaza directamente: next.config.ts reescribe acá cualquier request
// que llegue con `Accept: text/markdown`, manteniendo la URL original.
import { markdownPara, noEncontradoMd, pieMd } from '@/lib/agentes'
import { htmlAMarkdown, tituloHtml } from '@/lib/htmlAMarkdown'
import { SITE_URL } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const HEADERS = {
  'Content-Type': 'text/markdown; charset=utf-8',
  Vary: 'Accept',
  'X-Robots-Tag': 'noindex',
}

const md = (cuerpo: string, status = 200) => new Response(cuerpo, { status, headers: HEADERS })

// Para las páginas sin Markdown a mano se pide el HTML a esta misma app (por loopback,
// con Accept: text/html para que no vuelva a entrar acá) y se convierte.
async function desdeHtml(pathname: string, search: string): Promise<Response> {
  const origen = `http://127.0.0.1:${process.env.PORT ?? '3008'}`
  const res = await fetch(`${origen}${pathname}${search}`, {
    headers: { Accept: 'text/html' },
    redirect: 'manual',
    cache: 'no-store',
  })

  if (res.status >= 300 && res.status < 400) {
    const destino = res.headers.get('location')
    if (destino) {
      // El redirect interno apunta al loopback: se devuelve relativo al sitio público.
      const location = destino.startsWith(origen) ? destino.slice(origen.length) || '/' : destino
      return new Response(null, { status: res.status, headers: { Location: location, Vary: 'Accept' } })
    }
  }
  if (res.status === 404) return md(noEncontradoMd(pathname), 404)
  if (!res.ok || !(res.headers.get('content-type') ?? '').includes('text/html')) {
    return md(`# Error ${res.status}\n\nEsta página no está disponible en Markdown.\n\n${pieMd()}\n`, res.ok ? 406 : res.status)
  }

  const html = await res.text()
  let cuerpo = htmlAMarkdown(html, `${SITE_URL}${pathname}`)
  if (!/^# /m.test(cuerpo)) {
    const titulo = tituloHtml(html)
    if (titulo) cuerpo = `# ${titulo}\n\n${cuerpo}`
  }
  return md(`${cuerpo}\n\n${pieMd()}\n`)
}

export async function GET(req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const crudos = (await params).path ?? []
  const segmentos = crudos.map(s => {
    try { return decodeURIComponent(s) } catch { return s }
  })
  // La ruta se cita en el cuerpo del 404: se limpia para que no pueda inyectar Markdown.
  const pathname = ('/' + crudos.join('/')).replace(/[^\w\-./~%]/g, '').slice(0, 300)

  try {
    const cuerpo = await markdownPara(segmentos)
    if (cuerpo === null) return md(noEncontradoMd(pathname), 404)
    if (cuerpo !== undefined) return md(cuerpo)
    return await desdeHtml(pathname, new URL(req.url).search)
  } catch (err) {
    console.error('[md] error generando Markdown para', pathname, err)
    return md('# Error\n\nNo se pudo generar esta página. Probá de nuevo en unos minutos.\n', 500)
  }
}
