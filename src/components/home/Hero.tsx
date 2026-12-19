import { Link } from 'react-router-dom'
import { asset, srcSet } from '@/lib/asset'

/**
 * Portada: una sola foto fuerte del campo a todo el ancho, con el título encima.
 * La foto es una versión con más color y contraste de la de hojas (hojas-portada.webp).
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-verde-oscuro text-papel md:min-h-[84svh] md:items-center">
      <img
        src={asset('img/cultivo/hojas-portada.webp')}
        srcSet={srcSet('img/cultivo/hojas-portada.webp')}
        sizes="100vw"
        alt="Una mano sostiene una rama de moringa en nuestro campo, con la tierra colorada de fondo"
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full animate-[acercar_18s_ease-out_both] object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(8,30,28,.82)_0%,rgba(8,30,28,.35)_45%,rgba(8,30,28,0)_70%)] md:bg-[linear-gradient(90deg,rgba(8,30,28,.78)_0%,rgba(8,30,28,.45)_38%,rgba(8,30,28,0)_62%)]" />
      <div className="contenedor grid justify-items-start gap-5 pt-32 pb-12 md:py-24 [&>*]:animate-[subir_.9s_var(--ease-suave)_both] [&>*:nth-child(2)]:[animation-delay:.08s] [&>*:nth-child(3)]:[animation-delay:.16s] [&>*:nth-child(4)]:[animation-delay:.24s]">
        <p className="rotulo !text-lima">Cultivo propio en Misiones</p>
        <h1 className="max-w-[12ch] font-serif text-[clamp(2.9rem,7vw,6.2rem)] leading-[1.02] drop-shadow-[0_2px_20px_rgba(0,0,0,.3)]">Moringa que crece en nuestro campo</h1>
        <p className="bajada max-w-[40ch] text-papel/90">La plantamos, la secamos a la sombra y la envasamos nosotros. Sola o con cúrcuma, jengibre y magnesio.</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link to="/tienda" className="btn btn-lima min-w-[14rem]">Ver los productos</Link>
          <Link to="/nosotros" className="enlace text-papel hover:!text-lima">Conocé el campo</Link>
        </div>
      </div>
    </section>
  )
}
