import { Link } from 'react-router-dom'
import { reviews } from '@/data/reviews'
import { getProduct } from '@/lib/catalog'
import { Reveal } from '@/components/ui/Reveal'

/** Opiniones: foto del producto arriba, la frase del comprador en negrita y un enlace al producto. */
export function Reviews() {
  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="mb-10 grid gap-2">
          <p className="rotulo">Opiniones de compradores</p>
          <h2 className="titulo-lg">Lo que dicen quienes ya la toman</h2>
        </div>
        <div className="carrusel">
          {reviews.map((r, i) => {
            const p = getProduct(r.slug)
            return (
              <Reveal as="figure" key={i} delay={i * 80} className="flex h-full flex-col bg-arena p-7 md:p-8">
                <blockquote className="font-serif text-[1.7rem] leading-[1.2]">“{r.text}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-8">
                  <span className="grid size-11 place-items-center rounded-full bg-lima-suave text-sm font-bold">ML</span>
                  <span className="grid text-[0.9rem] leading-tight">
                    <span className="font-bold">Opinión de un comprador</span>
                    <span className="text-suave">Mercado Libre</span>
                  </span>
                </figcaption>
                {p && <Link to={`/producto/${p.slug}`} className="enlace mt-5 w-fit text-[0.92rem]">Ver {p.name}</Link>}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
