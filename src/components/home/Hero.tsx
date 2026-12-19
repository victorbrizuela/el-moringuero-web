import { Link } from 'react-router-dom'
import { asset } from '@/lib/asset'

/** Portada: foto grande del cultivo con el título encima y una banda petróleo con el botón lima. */
export function Hero() {
  return (
    <section className="bg-verde-oscuro text-papel">
      <div className="relative isolate flex min-h-[68svh] items-center justify-center overflow-hidden md:min-h-[74svh]">
        <img src={asset('img/cultivo/hojas.webp')} alt="Una mano sostiene una rama de moringa en el cultivo, con la tierra colorada de fondo" className="absolute inset-0 -z-10 size-full animate-[acercar_18s_ease-out_both] object-cover object-[70%_center] md:object-center" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,60,64,.2),rgba(11,60,64,.45))]" />
        <div className="contenedor grid justify-items-center gap-5 py-20 text-center [&>*]:animate-[subir_.9s_var(--ease-suave)_both] [&>*:nth-child(2)]:[animation-delay:.1s] [&>*:nth-child(3)]:[animation-delay:.2s]">
          <p className="rotulo !text-lima">Cultivo propio en Misiones</p>
          <h1 className="titulo-xl max-w-[15ch] drop-shadow-[0_2px_24px_rgba(0,0,0,.25)]">Moringa que crece en nuestro campo</h1>
          <p className="bajada max-w-[46ch] text-papel/90">Comprimidos, cápsulas, polvo y hoja. La plantamos, la secamos y la envasamos nosotros.</p>
        </div>
      </div>
      <div className="grid place-items-center py-6">
        <Link to="/tienda" className="btn btn-lima min-w-[16rem]">Ver los productos</Link>
      </div>
    </section>
  )
}
