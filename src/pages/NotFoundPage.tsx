import { Link } from 'react-router-dom'
import { asset } from '@/lib/asset'
import { usePageTitle } from '@/lib/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Página no encontrada')
  return (
    <section className="contenedor grid min-h-[80svh] place-content-center justify-items-center gap-6 pt-28 pb-20 text-center">
      <img src={asset('img/logo/isotipo-color.svg')} alt="" className="h-16 w-auto opacity-80" />
      <p className="rotulo">Error 404</p>
      <h1 className="titulo-lg max-w-[16ch]">Esta página <em>no existe</em></h1>
      <p className="max-w-[44ch] text-suave">Puede que el enlace esté mal escrito o que el producto ya no esté. Desde acá podés seguir.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/tienda" className="btn btn-primario">Ir a la tienda</Link>
        <Link to="/" className="btn btn-contorno">Volver al inicio</Link>
      </div>
    </section>
  )
}
