import { Link } from 'react-router-dom'
import { asset } from '@/lib/asset'
import { site } from '@/config/site'
import { HeroProductCard } from './HeroProductCard'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden text-papel">
      <img src={asset('img/cultivo/hojas.webp')} alt="Una mano sostiene una rama de moringa en el cultivo, con la tierra colorada de fondo" className="absolute inset-0 -z-10 size-full animate-[acercar_18s_ease-out_both] object-cover object-[72%_center] md:object-center" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(32,24,16,.45)_0%,rgba(32,24,16,.05)_35%,rgba(32,24,16,.25)_60%,rgba(32,24,16,.85)_100%)]" />

      <div className="contenedor grid gap-7 pt-32 pb-14 md:pb-24 [&>*]:animate-[subir_.9s_var(--ease-suave)_both] [&>*:nth-child(2)]:[animation-delay:.08s] [&>*:nth-child(3)]:[animation-delay:.16s] [&>*:nth-child(4)]:[animation-delay:.24s] [&>*:nth-child(5)]:[animation-delay:.32s]">
        <p className="rotulo !text-papel/80">Cultivo propio en Misiones</p>
        <h1 className="titulo-xl max-w-[12ch]">
          De la tierra colorada <em className="text-sol/95">a tu rutina</em>
        </h1>
        <p className="max-w-[40ch] text-lg font-light text-papel/90 md:text-xl">
          Comprimidos, cápsulas, polvo y hoja de moringa que plantamos, secamos y elaboramos en {site.origin}.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/tienda" className="btn btn-claro">Ver la tienda</Link>
          <Link to="/nosotros" className="btn border border-papel/50 text-papel hover:bg-papel/10">Cómo la hacemos</Link>
        </div>
        <p className="text-sm text-papel/75">Pedís por WhatsApp desde Posadas o por Mercado Libre desde todo el país.</p>
      </div>
      <HeroProductCard slug="moringa-400" />
    </section>
  )
}
