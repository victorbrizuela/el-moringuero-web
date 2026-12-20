import { Link } from 'react-router-dom'
import { ProductImage } from '@/components/ui/ProductImage'
import { getProduct } from '@/lib/catalog'

/**
 * Tres maneras de tomar la moringa sola, para elegir de un vistazo.
 * Los datos de cada tarjeta salen de la ficha del producto (presentación y modo de uso).
 */
const opciones = [
  { slug: 'moringa-400', titulo: 'En comprimidos', para: 'Para tomarla todos los días, sin percibir su sabor.' },
  { slug: 'polvo-1kg', titulo: 'En polvo', para: 'Para sumarla a batidos, comidas y postres.' },
  { slug: 'moringa-triturada', titulo: 'Hoja triturada', para: 'Para el mate y las infusiones.' },
]

export function FormatChooser() {
  return (
    <section aria-labelledby="como-tomarla" className="border-t border-linea">
      <div className="contenedor grid gap-10 py-14 md:py-20">
        <div className="grid gap-3">
          <p className="rotulo">La moringa sola</p>
          <h2 id="como-tomarla" className="titulo-lg max-w-[20ch]">¿Comprimidos, polvo u hoja?</h2>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {opciones.map((o) => {
            const p = getProduct(o.slug)
            if (!p) return null
            return (
              <li key={o.slug}>
                <Link to={`/producto/${p.slug}`} className="group grid h-full grid-cols-[6.5rem_1fr] items-center gap-5 rounded-[var(--radius-tile)] border border-tinta/20 bg-arena/60 p-4 transition-colors hover:border-tinta/60 md:grid-cols-1 md:items-start md:p-5">
                  <ProductImage src={p.images[0]} alt="" size="(min-width: 768px) 30vw, 104px" className="rounded-lg" />
                  <div className="grid gap-2">
                    <h3 className="font-serif text-[1.6rem] leading-tight">{o.titulo}</h3>
                    <p className="text-suave">{o.para}</p>
                    <p className="text-[.9rem] font-bold">{p.name} · {p.presentation}</p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
