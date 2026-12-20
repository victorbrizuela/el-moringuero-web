import { Link } from 'react-router-dom'
import { reviews } from '@/data/reviews'
import { mercadoLibreLink } from '@/config/site'
import { getProduct } from '@/lib/catalog'
import { Reveal } from '@/components/ui/Reveal'

/** Opiniones: foto del producto arriba, la frase del comprador en negrita y un enlace al producto. */
export function Reviews() {
  // Solo se muestran opiniones copiadas de Mercado Libre con nombre y fecha; sin eso parecen inventadas.
  const real = reviews.filter((r) => r.author && r.date)
  if (real.length === 0) {
    // Mientras no estén copiadas, se manda a leerlas en la tienda de Mercado Libre.
    return (
      <section className="seccion lisa">
        <div className="contenedor flex flex-col items-start justify-between gap-5 border-y border-linea py-10 md:flex-row md:items-center">
          <div className="grid gap-2">
            <p className="rotulo">Opiniones de compradores</p>
            <h2 className="titulo-md">Opiniones de quienes ya nos eligieron</h2>
          </div>
          <a href={mercadoLibreLink} target="_blank" rel="noopener" className="btn btn-contorno max-md:w-full max-md:whitespace-normal max-md:text-center">Ver opiniones en Mercado Libre</a>
        </div>
      </section>
    )
  }
  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="mb-10 grid gap-2">
          <p className="rotulo">Opiniones de compradores</p>
          <h2 className="titulo-lg">Lo que dicen quienes ya nos eligieron</h2>
        </div>
        <div className="carrusel">
          {real.map((r, i) => {
            const p = getProduct(r.slug)
            return (
              <Reveal as="figure" key={i} delay={i * 80} className="flex h-full flex-col bg-arena p-7 md:p-8">
                <blockquote className="font-serif text-[1.7rem] leading-[1.2]">“{r.text}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-8">
                  <span className="grid size-11 place-items-center rounded-full bg-lima-suave text-sm font-bold">{r.author!.slice(0, 2).toUpperCase()}</span>
                  <span className="grid text-[0.9rem] leading-tight">
                    <span className="font-bold">{r.author}</span>
                    <span className="text-suave">Mercado Libre · {r.date}</span>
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
