import { useState } from 'react'
import { ProductImage } from '@/components/ui/ProductImage'
import { asset } from '@/lib/asset'

/** Foto grande cuadrada y miniaturas del mismo formato debajo. */
export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0)
  return (
    <div className="grid gap-3">
      <ProductImage src={images[active]} alt={alt} eager />
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-pressed={i === active}
              className={`marco-producto !rounded-xl ring-1 transition ${i === active ? 'ring-verde' : 'ring-transparent hover:ring-linea'}`}
            >
              <img src={asset(src)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
