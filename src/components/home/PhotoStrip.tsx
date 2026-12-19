import { asset, sizes, srcSet } from '@/lib/asset'

/**
 * Franja de foto a todo el ancho, de proporción 16:5 en computadora.
 * Es un lugar pensado para fotos de ambiente (por ejemplo, el frasco en una escena del campo).
 */
export function PhotoStrip({ src, alt, position = 'center' }: { src: string; alt: string; position?: string }) {
  return (
    <div className="foto-ambiente aspect-[16/9] md:aspect-[16/5]">
      <img src={asset(src)} srcSet={srcSet(src)} sizes={sizes.full} alt={alt} loading="lazy" style={{ objectPosition: position }} />
    </div>
  )
}
