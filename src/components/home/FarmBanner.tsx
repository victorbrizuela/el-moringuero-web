import { Link } from 'react-router-dom'
import { asset, sizes, srcSet } from '@/lib/asset'
import { site } from '@/config/site'

/** Foto a todo el ancho con una tarjeta crema redondeada encima, abajo a la izquierda. */
export function FarmBanner() {
  return (
    <section className="relative isolate">
      <div className="foto-ambiente aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/7]">
        <img src={asset('img/cultivo/ejemplares-7-anios.webp')} srcSet={srcSet('img/cultivo/ejemplares-7-anios.webp')} sizes={sizes.full} alt="Árboles de moringa de siete años en el campo" loading="lazy" className="object-[center_25%]" />
      </div>
      <div className="contenedor absolute inset-x-0 bottom-6 md:bottom-12">
        <div className="grid max-w-xl gap-3 rounded-[1.4rem] bg-arena p-7 md:p-10">
          <p className="rotulo">El campo de El Moringuero</p>
          <h2 className="titulo-md">La moringa crece acá</h2>
          <p className="text-suave">Todas las fotos del cultivo son de nuestro campo en {site.origin}.</p>
          <Link to="/nosotros" className="enlace mt-1 w-fit">Conocé el campo</Link>
        </div>
      </div>
    </section>
  )
}
