import { useState } from 'react'
import { ProductImage } from '@/components/ui/ProductImage'
import { asset, sizes, srcSet } from '@/lib/asset'

/** Foto grande en un recuadro arena con borde fino y esquinas redondeadas; miniaturas en fila debajo. */
export function Gallery({ images, alt, badge }: { images: string[]; alt: string; badge?: string }) {
  const [active, setActive] = useState(0)
  return (
    <div className="grid gap-3">
      <div className="relative overflow-hidden rounded-xl border border-tinta/40">
        <ProductImage src={images[active]} alt={alt} eager size={sizes.half} />
        {badge && <span className="pastilla pastilla-lima absolute top-4 left-4">{badge}</span>}
      </div>
      {images.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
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
