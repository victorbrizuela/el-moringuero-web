import { Hero } from '@/components/home/Hero'
import { ProductExplorer } from '@/components/home/ProductExplorer'
import { BuyDirect } from '@/components/home/BuyDirect'
import { PhotoStrip } from '@/components/home/PhotoStrip'
import { Reviews } from '@/components/home/Reviews'
import { WhyUs } from '@/components/home/WhyUs'
import { Process } from '@/components/home/Process'
import { FieldToJar } from '@/components/home/FieldToJar'
import { FarmBanner } from '@/components/home/FarmBanner'
import { LearnTeaser } from '@/components/home/LearnTeaser'
import { ProductCarousel } from '@/components/product/ProductCarousel'
import { catalog, sortForShop } from '@/lib/catalog'
import { usePageTitle } from '@/lib/usePageTitle'

/** Portada. El orden de las secciones sigue el de la referencia de diseño. */
export function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <ProductExplorer />
      <BuyDirect />
      <PhotoStrip src="img/cultivo/ramas-cosechadas.webp" alt="Ramas de moringa recién cosechadas" />
      <Reviews />
      <WhyUs />
      <Process />
      <FieldToJar />
      <FarmBanner />
      <section className="seccion">
        <div className="contenedor">
          <h2 className="titulo-lg mb-10">Toda la línea</h2>
          <ProductCarousel products={sortForShop(catalog).filter((p) => p.availability !== 'coming-soon')} label="Todos los productos" />
        </div>
      </section>
      <LearnTeaser />
    </>
  )
}
