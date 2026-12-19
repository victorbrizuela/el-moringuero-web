import { Hero } from '@/components/home/Hero'
import { NeedTiles } from '@/components/home/NeedTiles'
import { ProductExplorer } from '@/components/home/ProductExplorer'
import { IngredientStrip } from '@/components/home/IngredientStrip'
import { FarmStory } from '@/components/home/FarmStory'
import { BuyDirect } from '@/components/home/BuyDirect'
import { Reviews } from '@/components/home/Reviews'
import { LearnTeaser } from '@/components/home/LearnTeaser'
import { usePageTitle } from '@/lib/usePageTitle'

/**
 * Portada. Arriba lo que se compra (objetivos y más elegidos), después los ingredientes,
 * el campo y cómo comprar. Las fotos grandes del campo quedan para una sola banda.
 */
export function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <NeedTiles />
      <ProductExplorer />
      <IngredientStrip />
      <FarmStory />
      <BuyDirect />
      <Reviews />
      <LearnTeaser />
    </>
  )
}
