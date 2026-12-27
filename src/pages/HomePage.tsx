import { Hero } from '@/components/home/Hero'
import { NeedTiles } from '@/components/home/NeedTiles'
import { EditorialSplit } from '@/components/home/EditorialSplit'
import { ProductExplorer } from '@/components/home/ProductExplorer'
import { IngredientStrip } from '@/components/home/IngredientStrip'
import { LineTiles } from '@/components/home/LineTiles'
import { SelvaBand } from '@/components/home/SelvaBand'
import { FarmStory } from '@/components/home/FarmStory'
import { BuyDirect } from '@/components/home/BuyDirect'
import { Reviews } from '@/components/home/Reviews'
import { LearnTeaser } from '@/components/home/LearnTeaser'
import { usePageTitle } from '@/lib/usePageTitle'

/**
 * Portada. Foto grande arriba, después lo que se compra (por objetivo y lo más elegido), y entre medio bloques editoriales
 * con foto y mucho aire, como la referencia de diseño. Se alternan fondos claros y oscuros para marcar el ritmo. Las fotos salen de scripts/editorial.py.
 */
export function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <NeedTiles />
      <ProductExplorer />
      <EditorialSplit
        image="img/editorial/polvo-mesa.webp"
        alt="Hoja de moringa molida en un plato, sobre una mesa de madera"
        eyebrow="Nuestra moringa"
        title="Solo hoja, sin agregados"
        cta={{ to: '/producto/moringa-400', label: 'Conocé Moringa 400' }}
      >
        <p>Cosechamos la hoja, la secamos de manera natural y la molemos. Los comprimidos de Moringa 400 se hacen solo con hoja, sin excipientes ni aditivos.</p>
        <p>También en polvo para la cocina, y como base de fórmulas con cúrcuma, jengibre, vitamina C o magnesio.</p>
      </EditorialSplit>
      <LineTiles />
      <SelvaBand />
      <IngredientStrip />
      <FarmStory />
      <LearnTeaser />
      <BuyDirect />
      <Reviews />
    </>
  )
}
