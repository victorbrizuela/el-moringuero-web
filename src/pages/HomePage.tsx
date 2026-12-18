import { Link } from 'react-router-dom'
import { Hero } from '@/components/home/Hero'
import { TrustBar } from '@/components/home/TrustBar'
import { NeedsGrid } from '@/components/home/NeedsGrid'
import { Process } from '@/components/home/Process'
import { Manifesto } from '@/components/home/Manifesto'
import { Reviews } from '@/components/home/Reviews'
import { Marquee } from '@/components/home/Marquee'
import { LearnTeaser } from '@/components/home/LearnTeaser'
import { ProductGrid } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { featuredProducts } from '@/lib/catalog'
import { usePageTitle } from '@/lib/usePageTitle'

export function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <TrustBar />
      <section className="py-20 md:py-28">
        <div className="contenedor">
          <SectionHeading kicker="Tienda" title={<>Los más <em>elegidos</em></>} action={<Link to="/tienda" className="enlace">Ver todos los productos</Link>} />
          <ProductGrid products={featuredProducts(4)} />
        </div>
      </section>
      <Manifesto />
      <NeedsGrid />
      <Marquee />
      <Process />
      <Reviews />
      <LearnTeaser />
    </>
  )
}
