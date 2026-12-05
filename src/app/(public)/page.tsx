import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { INCLUDE_COLORES } from '@/lib/coloresServer'
import HeroSlider from '@/components/public/HeroSlider'
import BeneficiosBar from '@/components/public/BeneficiosBar'
import CategoriaGrid from '@/components/public/CategoriaGrid'
import ProductoGrid from '@/components/public/ProductoGrid'
import BannerDestacado from '@/components/public/BannerDestacado'
import PromoPopup from '@/components/public/PromoPopup'
import { promo12CuotasActiva, PROMO_12_CUOTAS_FLYER } from '@/lib/promos'
import { jsonLdNegocio } from '@/lib/negocio'
import { SITE_NAME } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

async function getData() {
  const [sliderItems, categorias, destacados, novedades, config] = await Promise.all([
    prisma.sliderItem.findMany({ where: { activo: true }, orderBy: { orden: 'asc' } }),
    prisma.categoria.findMany({ where: { activa: true }, orderBy: { orden: 'asc' }, include: { _count: { select: { productos: true } } } }),
    prisma.producto.findMany({ where: { activo: true, destacado: true }, include: { categoria: true, ...INCLUDE_COLORES }, take: 8, orderBy: { creadoEn: 'desc' } }),
    prisma.producto.findMany({ where: { activo: true, novedad: true }, include: { categoria: true, ...INCLUDE_COLORES }, take: 8, orderBy: { creadoEn: 'desc' } }),
    prisma.configuracion.findUnique({ where: { id: 1 } }),
  ])
  return { sliderItems, categorias, destacados, novedades, config }
}

export default async function HomePage() {
  const { sliderItems, categorias, destacados, novedades, config } = await getData()

  return (
    <>
      {jsonLdNegocio().map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
      {/* El hero es una imagen: el título principal va como texto para lectores de pantalla y buscadores. */}
      <h1 className="sr-only">{`${SITE_NAME} — Fábrica de muebles en El Palomar, Buenos Aires`}</h1>
      {promo12CuotasActiva() && PROMO_12_CUOTAS_FLYER && <PromoPopup {...PROMO_12_CUOTAS_FLYER} />}
      <HeroSlider items={sliderItems} intervalo={config?.sliderIntervalo ?? 5} transicion={config?.sliderTransicion ?? 'fade'} />
      <BeneficiosBar />
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gris-oscuro mb-8">Categorías</h2>
        <CategoriaGrid categorias={categorias} />
      </section>
      <BannerDestacado />
      {destacados.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-gris-oscuro mb-8">Productos Destacados</h2>
          <ProductoGrid productos={destacados} />
        </section>
      )}
      {novedades.length > 0 && (
        <section className="bg-gris-fondo py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gris-oscuro mb-8">Novedades</h2>
            <ProductoGrid productos={novedades} />
          </div>
        </section>
      )}
      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-3xl font-bold text-gris-oscuro mb-6">Fábrica de muebles en El Palomar</h2>
        <p className="text-gris-medio leading-relaxed mb-4">
          Mueble UNO es una fábrica de muebles ubicada en El Palomar, Buenos Aires. Diseñamos, producimos y vendemos
          nuestros propios muebles para cocina, baño, living, dormitorio, comedor y oficina, sin intermediarios y a
          precio de fábrica.
        </p>
        <p className="text-gris-medio leading-relaxed mb-6">
          También fabricamos muebles a medida —placards, cocinas y escritorios— y trabajamos con carpinteros y
          estudios de arquitectura. Comprá online con envío a domicilio a todo el país y pagá en cuotas, o escribinos
          por WhatsApp para que te asesoremos.
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href="/quienes-somos" className="text-rojo-principal hover:underline">Quiénes somos</Link>
          <Link href="/muebles-a-medida" className="text-rojo-principal hover:underline">Muebles a medida</Link>
          <Link href="/contacto" className="text-rojo-principal hover:underline">Contacto</Link>
        </div>
      </section>
    </>
  )
}
