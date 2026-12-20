import { Link } from 'react-router-dom'
import { asset } from '@/lib/asset'
import { usePageTitle } from '@/lib/usePageTitle'
import { featuredProducts } from '@/lib/catalog'
import { ProductGrid } from '@/components/product/ProductCard'

/** Página que no existe: el camino de vuelta y lo más elegido, para que nadie quede en un callejón. */
export function NotFoundPage() {
  usePageTitle('Página no encontrada')
  return (
    <>
      <section className="contenedor grid min-h-[60svh] place-content-center justify-items-center gap-6 pt-10 pb-16 text-center">
        <img src={asset('img/logo/isotipo-color.svg')} alt="" className="h-16 w-auto opacity-80" />
        <p className="rotulo">Error 404</p>
        <h1 className="titulo-lg max-w-[16ch]">Esta página no existe</h1>
        <p className="max-w-[44ch] text-suave">Puede que el enlace esté mal escrito o que el producto ya no esté. Desde acá podés seguir.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/tienda" className="btn btn-primario">Ir a la tienda</Link>
          <Link to="/" className="btn btn-contorno">Volver al inicio</Link>
        </div>
      </section>
      <section aria-labelledby="mas-elegidos" className="contenedor border-t border-linea pt-14 pb-20">
        <h2 id="mas-elegidos" className="titulo-md mb-10">Lo más elegido</h2>
        <ProductGrid products={featuredProducts(4)} />
      </section>
    </>
  )
}
