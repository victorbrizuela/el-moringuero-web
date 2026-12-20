import type { ReactNode } from 'react'
import { asset, srcSet } from '@/lib/asset'

/** Cabecera de las páginas interiores: título de página y, si se pasa, una foto a la derecha. */
export function PageHeader({ kicker, title, children, image }: { kicker?: string; title: ReactNode; children?: ReactNode; image?: { src: string; alt: string } }) {
  return (
    <div className={`contenedor grid gap-6 pt-10 pb-10 md:pt-16 md:pb-14 ${image ? 'md:grid-cols-[1fr_minmax(0,26rem)] md:items-end md:gap-12 lg:grid-cols-[1fr_minmax(0,32rem)]' : ''}`}>
      <div className="grid gap-3 md:gap-4">
        {kicker && <p className="rotulo">{kicker}</p>}
        <h1 className="titulo-xl max-w-[16ch]">{title}</h1>
        {children && <div className="max-w-[56ch] text-lg text-suave">{children}</div>}
      </div>
      {image && (
        <div className="hidden aspect-[16/10] overflow-hidden rounded-[var(--radius-tile)] bg-arena md:block">
          <img key={image.src} src={asset(image.src)} srcSet={srcSet(image.src)} sizes="32rem" alt={image.alt} className="size-full object-cover [animation:aparecer_.6s_ease]" />
        </div>
      )}
    </div>
  )
}
