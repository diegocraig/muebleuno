import type { Metadata } from 'next'
import Link from 'next/link'
import { NEGOCIO, direccionCompleta } from '@/lib/negocio'

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: `Qué datos personales trata ${NEGOCIO.nombre}, para qué los usa y cómo ejercer tus derechos de acceso, rectificación y supresión.`,
  alternates: { canonical: '/politica-de-privacidad' },
}

// Fecha de la última revisión del texto. Actualizarla cuando cambie el contenido.
const ULTIMA_ACTUALIZACION = '5 de diciembre de 2026'

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-semibold text-gris-oscuro mb-4">{titulo}</h2>
      <div className="space-y-3 text-gris-medio leading-relaxed">{children}</div>
    </section>
  )
}

export default function PoliticaDePrivacidadPage() {
  const mail = (
    <a href={`mailto:${NEGOCIO.email}`} className="text-rojo-principal hover:underline">{NEGOCIO.email}</a>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-3 text-rojo-principal">Política de Privacidad</h1>
      <p className="text-sm text-gris-medio mb-10">Última actualización: {ULTIMA_ACTUALIZACION}</p>

      <Seccion titulo="1. Quién es responsable de tus datos">
        <p>
          El responsable del tratamiento de los datos personales recolectados en{' '}
          <strong className="text-gris-oscuro">muebleuno.com</strong> es {NEGOCIO.nombre}, fábrica de muebles con
          domicilio en {direccionCompleta()}.
        </p>
        <p>
          Para cualquier consulta sobre esta política o sobre tus datos podés escribirnos a {mail} o por los
          canales de la página de <Link href="/contacto" className="text-rojo-principal hover:underline">Contacto</Link>.
        </p>
      </Seccion>

      <Seccion titulo="2. Qué datos recolectamos">
        <p><strong className="text-gris-oscuro">Cuando hacés un pedido.</strong> Te pedimos nombre y apellido, email,
          teléfono, dirección de entrega y, de forma opcional, tu DNI y las notas que quieras agregar. Guardamos
          además el detalle de lo que compraste, el importe, la forma de envío elegida y el estado del pago.</p>
        <p><strong className="text-gris-oscuro">Cuando pagás con tarjeta.</strong> El pago se realiza en la plataforma
          Nave. Los datos de tu tarjeta los ingresás directamente allí: {NEGOCIO.nombre} no los ve ni los almacena.
          Solo recibimos la confirmación de si el pago fue aprobado o rechazado.</p>
        <p><strong className="text-gris-oscuro">Cuando nos escribís.</strong> El formulario de contacto abre una
          conversación de WhatsApp con el mensaje que escribiste; no guarda esos datos en nuestro sitio. Las
          conversaciones por WhatsApp y por email quedan en esas plataformas.</p>
        <p><strong className="text-gris-oscuro">Cuando navegás el sitio.</strong> Nuestro servidor registra datos
          técnicos de cada visita (dirección IP, fecha y hora, página solicitada y tipo de navegador) con fines de
          seguridad y diagnóstico. El carrito de compras se guarda en tu propio navegador.</p>
      </Seccion>

      <Seccion titulo="3. Para qué los usamos">
        <ul className="list-disc pl-6 space-y-2">
          <li>Procesar tu pedido, coordinar la entrega y enviarte la confirmación y las novedades de tu compra.</li>
          <li>Emitir la factura y cumplir con nuestras obligaciones legales e impositivas.</li>
          <li>Responder tus consultas y pedidos de presupuesto.</li>
          <li>Prevenir fraudes y mantener la seguridad del sitio.</li>
          <li>Medir cómo se usa el sitio y el resultado de nuestra publicidad (ver punto 4).</li>
        </ul>
        <p>No vendemos ni alquilamos tus datos personales a terceros.</p>
      </Seccion>

      <Seccion titulo="4. Cookies y herramientas de medición">
        <p>
          Usamos el <strong className="text-gris-oscuro">píxel de Meta</strong> (Facebook e Instagram) para saber qué
          páginas y productos se visitan y medir el resultado de nuestros anuncios. Esta herramienta utiliza cookies
          y puede asociar tu actividad en este sitio con tu cuenta de Facebook o Instagram, según la configuración
          de privacidad que tengas en esas plataformas.
        </p>
        <p>
          La página de Contacto incluye un mapa de <strong className="text-gris-oscuro">Google Maps</strong>, que
          puede usar sus propias cookies.
        </p>
        <p>
          Podés bloquear o borrar las cookies desde la configuración de tu navegador, y administrar tus preferencias
          de anuncios desde tu cuenta de Meta. El sitio sigue funcionando sin esas cookies.
        </p>
      </Seccion>

      <Seccion titulo="5. Con quién los compartimos">
        <p>Compartimos solo los datos necesarios, y solo con quienes nos prestan servicios para poder venderte:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong className="text-gris-oscuro">Nave</strong>, para procesar el pago.</li>
          <li><strong className="text-gris-oscuro">Empresas de transporte y logística</strong>, cuando el envío de tu pedido lo requiere.</li>
          <li><strong className="text-gris-oscuro">Google</strong>, que nos provee el correo electrónico y el almacenamiento de copias de seguridad.</li>
          <li><strong className="text-gris-oscuro">Oracle Cloud</strong>, donde está alojado el sitio.</li>
          <li><strong className="text-gris-oscuro">Meta</strong>, para la medición descripta en el punto 4.</li>
        </ul>
        <p>
          Algunos de estos proveedores procesan información en servidores ubicados fuera de la Argentina. También
          podemos entregar datos cuando una autoridad competente lo requiera por ley.
        </p>
      </Seccion>

      <Seccion titulo="6. Cuánto tiempo los conservamos">
        <p>
          Conservamos los datos de tus pedidos mientras sean necesarios para gestionar la compra, la garantía y
          posibles reclamos, y durante los plazos que exigen las normas impositivas y de defensa del consumidor.
        </p>
      </Seccion>

      <Seccion titulo="7. Cómo los protegemos">
        <p>
          El sitio funciona íntegramente sobre una conexión cifrada (HTTPS), el acceso al panel de administración
          está restringido y realizamos copias de seguridad periódicas. Ningún sistema es infalible, pero tomamos
          medidas razonables para evitar accesos no autorizados, pérdidas o alteraciones de la información.
        </p>
      </Seccion>

      <Seccion titulo="8. Tus derechos">
        <p>
          De acuerdo con la Ley N° 25.326 de Protección de los Datos Personales, podés pedirnos en cualquier momento
          acceder a tus datos, corregirlos, actualizarlos o suprimirlos. Para hacerlo, escribinos a {mail} indicando
          tu nombre y el email o teléfono que usaste en tu compra.
        </p>
        <p>
          El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma
          gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto,
          conforme lo establecido en el artículo 14, inciso 3 de la Ley N° 25.326.
        </p>
        <p>
          La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley N° 25.326,
          tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus
          derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.
        </p>
      </Seccion>

      <Seccion titulo="9. Menores de edad">
        <p>
          Este sitio está dirigido a personas mayores de 18 años. No recolectamos a sabiendas datos de menores de edad.
        </p>
      </Seccion>

      <Seccion titulo="10. Cambios en esta política">
        <p>
          Podemos actualizar esta política para reflejar cambios en el sitio o en la normativa. La versión vigente es
          siempre la publicada en esta página, con su fecha de última actualización.
        </p>
      </Seccion>
    </div>
  )
}
