import { Link } from 'react-router-dom'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Reveal } from '@/components/ui/Reveal'

export function Manifesto() {
  return (
    <section className="overflow-hidden bg-verde text-papel">
      <div className="grid md:grid-cols-2">
        <div className="relative min-h-[22rem] md:min-h-[38rem]">
          <img src={asset('img/cultivo/ejemplares-7-anios.webp')} srcSet={srcSet('img/cultivo/ejemplares-7-anios.webp')} sizes={sizes.half} alt="Árboles de moringa de siete años en el campo" loading="lazy" className="absolute inset-0 size-full object-cover object-[center_20%]" />
        </div>
        <Reveal className="flex flex-col justify-center gap-8 px-[clamp(1.25rem,6vw,6rem)] py-16 md:py-24">
          <p className="rotulo !text-sol/80">Somos productores</p>
          <blockquote className="titulo-lg max-w-[18ch]">
            La moringa de cada pote creció en nuestro campo, sobre <em className="text-sol">tierra colorada</em>.
          </blockquote>
          <p className="max-w-[44ch] font-light text-papel/80">
            Plantamos, cosechamos, secamos y molemos nosotros. Por eso sabemos qué hay en cada frasco.
          </p>
          <Link to="/nosotros" className="enlace w-fit text-papel hover:!text-sol">Conocé el cultivo</Link>
        </Reveal>
      </div>
    </section>
  )
}
