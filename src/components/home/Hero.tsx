import { Link } from 'react-router-dom'
import { asset, srcSet } from '@/lib/asset'

/**
 * Portada: una sola foto grande a todo el ancho (hojas de moringa a contraluz) con el título encima.
 * La foto viene de scripts/editorial.py.
 */
export function Hero() {
  return (
    <section className="primera-pantalla relative isolate flex items-end overflow-hidden bg-[#0c1a12] text-papel md:items-center">
      <img
        src={asset('img/editorial/portada.webp')}
        srcSet={srcSet('img/editorial/portada.webp', true)}
        sizes="100vw"
        alt="Hojas de moringa a contraluz"
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full animate-[acercar_20s_ease-out_both] object-cover object-[68%_center] md:object-[85%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(8,22,14,.85)_0%,rgba(8,22,14,.4)_50%,rgba(8,22,14,0)_75%)] md:bg-[linear-gradient(90deg,rgba(8,22,14,.7)_0%,rgba(8,22,14,.25)_45%,rgba(8,22,14,0)_65%)]" />
      <div className="contenedor grid justify-items-start gap-6 pt-40 pb-14 md:py-28 [&>*]:animate-[subir_1s_var(--ease-suave)_both] [&>*:nth-child(2)]:[animation-delay:.1s] [&>*:nth-child(3)]:[animation-delay:.2s] [&>*:nth-child(4)]:[animation-delay:.3s]">
        <p className="rotulo !text-lima">Cultivo propio en Misiones</p>
        <h1 className="max-w-[11ch] font-serif text-[clamp(3.1rem,7.6vw,7rem)] leading-[0.98]">Moringa que crece en nuestro campo</h1>
        <p className="max-w-[36ch] text-[1.15rem] leading-relaxed text-papel/85 md:text-[1.25rem]">La plantamos, la secamos a la sombra y la envasamos nosotros.</p>
        <Link to="/tienda" className="btn btn-lima mt-2 min-w-[15rem]">Ver los productos</Link>
      </div>
    </section>
  )
}
