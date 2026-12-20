import { useState } from 'react'
import { ProductImage } from '@/components/ui/ProductImage'
import { asset, sizes, srcSet } from '@/lib/asset'

/**
 * Foto grande en un recuadro arena con borde fino y esquinas redondeadas; miniaturas en fila debajo.
 * En el celular la foto es más baja y las miniaturas pasan a puntos, para que la compra entre en la primera pantalla.
 */
export function Gallery({ images, alt, badge, fill = false }: { images: string[]; alt: string; badge?: string; fill?: boolean }) {
  const [active, setActive] = useState(0)
  return (
    <div className="grid gap-3">
      <div className="relative overflow-hidden rounded-xl border border-tinta/40">
        <ProductImage src={images[active]} alt={alt} eager fill={fill} size={sizes.half} className="max-md:!aspect-[16/10]" />
        {badge && <span className="pastilla pastilla-lima absolute top-4 left-4">{badge}</span>}
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-1.5 flex justify-center md:hidden">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActive(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-pressed={i === active}
                className="grid size-6 place-items-center"
              >
                <span className={`size-2.5 rounded-full border border-tinta ${i === active ? 'bg-tinta' : 'bg-papel'}`} />
              </button>
            ))}
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="hidden gap-2.5 overflow-x-auto pb-1 md:flex">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-pressed={i === active}
              className={`marco-producto w-[4.5rem] shrink-0 overflow-hidden rounded-md border transition md:w-20 ${i === active ? 'border-tinta' : 'border-transparent hover:border-tinta/40'}`}
            >
              <img src={asset(src)} srcSet={srcSet(src)} sizes={sizes.thumb} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
