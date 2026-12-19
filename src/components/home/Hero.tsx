import { Link } from 'react-router-dom'
import { asset, srcSet } from '@/lib/asset'
import { getProduct } from '@/lib/catalog'
import { getIngredient } from '@/data/ingredients'
import { PhotoCredits } from '@/components/ui/PhotoCredits'

/**
 * Portada: texto a la izquierda sobre arena y, a la derecha, un mosaico con la hoja del campo,
 * un ingrediente y un producto. Mezcla planta y frasco, como la referencia de diseño.
 */
export function Hero() {
  const curcuma = getIngredient('curcuma')
  const product = getProduct('golden-mix-capsulas')
  return (
    <section className="bg-arena">
      <div className="contenedor grid items-center gap-10 py-10 md:grid-cols-[1fr_1.1fr] md:gap-14 md:py-16 lg:py-20">
        <div className="grid justify-items-start gap-5 [&>*]:animate-[subir_.9s_var(--ease-suave)_both] [&>*:nth-child(2)]:[animation-delay:.08s] [&>*:nth-child(3)]:[animation-delay:.16s] [&>*:nth-child(4)]:[animation-delay:.24s]">
          <p className="rotulo">Cultivo propio en Misiones</p>
          <h1 className="titulo-xl max-w-[14ch]">Moringa que crece en nuestro campo</h1>
          <p className="bajada max-w-[42ch]">La plantamos, la secamos a la sombra y la envasamos nosotros. Sola o con cúrcuma, jengibre y magnesio.</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/tienda" className="btn btn-primario min-w-[14rem]">Ver los productos</Link>
            <Link to="/nosotros" className="enlace">Conocé el campo</Link>
          </div>
        </div>

        <div className="grid gap-2">
          <div className="grid aspect-[5/4] grid-cols-[1.25fr_1fr] grid-rows-2 gap-3 md:gap-4">
            <div className="foto-ambiente row-span-2 rounded-2xl">
              <img src={asset('img/cultivo/hojas.webp')} srcSet={srcSet('img/cultivo/hojas.webp')} sizes="(min-width: 768px) 30vw, 55vw" alt="Una rama de moringa en nuestro campo, con la tierra colorada de fondo" fetchPriority="high" />
            </div>
            {curcuma.image && (
              <div className="foto-ambiente rounded-2xl">
                <img src={asset(curcuma.image)} srcSet={srcSet(curcuma.image)} sizes="(min-width: 768px) 22vw, 45vw" alt="Raíces de cúrcuma" />
              </div>
            )}
            {product && (
              <Link to={`/producto/${product.slug}`} className="marco-producto group rounded-2xl bg-papel" aria-label={`Ver ${product.name}`}>
                <img src={asset(product.images[0])} srcSet={srcSet(product.images[0])} sizes="(min-width: 768px) 22vw, 45vw" alt={product.name} className="group-hover:scale-[1.04]" />
                <span className="pastilla pastilla-lima absolute bottom-3 left-3">{product.name}</span>
              </Link>
            )}
          </div>
          <PhotoCredits ids={['curcuma']} className="text-right" />
        </div>
      </div>
    </section>
  )
}
