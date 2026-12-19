import { Reveal } from '@/components/ui/Reveal'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { asset, sizes, srcSet } from '@/lib/asset'

/**
 * Bloque editorial a dos columnas: una foto grande de un lado y, del otro, rótulo, título, texto y un enlace.
 * Con `flip` la foto va a la derecha.
 */
export function EditorialSplit({ image, alt, eyebrow, title, children, cta, flip = false, tone = 'arena' }: {
  image: string
  alt: string
  eyebrow: string
  title: string
  children: ReactNode
  cta: { to: string; label: string }
  flip?: boolean
  tone?: 'arena' | 'fondo'
}) {
  return (
    <section className={`grid md:grid-cols-2 ${tone === 'arena' ? 'bg-arena' : ''}`}>
      <div className={`foto-ambiente aspect-[4/5] md:aspect-auto md:min-h-[44rem] ${flip ? 'md:order-2' : ''}`}>
        <img src={asset(image)} srcSet={srcSet(image)} sizes={sizes.half} alt={alt} loading="lazy" />
      </div>
      <Reveal className="grid content-center justify-items-start gap-6 px-[clamp(1.25rem,6vw,7rem)] py-16 md:py-24">
        <p className="rotulo">{eyebrow}</p>
        <h2 className="max-w-[14ch] font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.05]">{title}</h2>
        <div className="grid max-w-[44ch] gap-4 text-[1.08rem] leading-relaxed text-suave">{children}</div>
        <Link to={cta.to} className="btn btn-primario mt-2">{cta.label}</Link>
      </Reveal>
    </section>
  )
}
