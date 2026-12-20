import { Link } from 'react-router-dom'
import { reviews } from '@/data/reviews'
import { press, pressHome } from '@/data/about'
import { mercadoLibreLink } from '@/config/site'
import { getProduct } from '@/lib/catalog'
import { Reveal } from '@/components/ui/Reveal'

/** Opiniones: foto del producto arriba, la frase del comprador en negrita y un enlace al producto. */
export function Reviews() {
  // Solo se muestran opiniones copiadas de Mercado Libre con nombre y fecha; sin eso parecen inventadas.
  const real = reviews.filter((r) => r.author && r.date)
  if (real.length === 0) {
    // Mientras no estén copiadas las opiniones, se muestran las notas de prensa (reales) y se manda a leer las opiniones a Mercado Libre.
    return (
      <section className="seccion">
        <div className="contenedor">
          <div className="mb-10 grid gap-3 md:mb-12">
            <p className="rotulo">En los medios y en Mercado Libre</p>
            <h2 className="titulo-lg max-w-[18ch]">Lo que se dijo de nuestro trabajo</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {pressHome.map((n, i) => (
              <Reveal key={n.url} delay={i * 90} as="article" className="flex flex-col rounded-[var(--radius-tile)] border border-linea bg-papel p-7 md:p-8">
                <p className="text-[.8rem] font-bold uppercase tracking-[.16em] text-oliva">{n.outlet} · {n.date}</p>
                <h3 className="mt-5 mb-8 font-serif text-[1.55rem] leading-[1.2] md:text-[1.7rem]">{n.title}</h3>
                <a href={n.url} target="_blank" rel="noopener" className="enlace enlace-flecha mt-auto w-fit text-[.95rem]">Leer la nota</a>
              </Reveal>
            ))}
            <Reveal delay={pressHome.length * 90} as="article" className="flex flex-col rounded-[var(--radius-tile)] bg-verde-oscuro p-7 text-papel md:p-8">
              <p className="text-[.8rem] font-bold uppercase tracking-[.16em] text-lima">Opiniones de compradores</p>
              <h3 className="mt-5 mb-8 font-serif text-[1.55rem] leading-[1.2] md:text-[1.7rem]">Las opiniones de quienes ya nos compraron</h3>
              <a href={mercadoLibreLink} target="_blank" rel="noopener" className="btn btn-lima mt-auto w-fit max-w-full whitespace-normal text-center max-lg:w-full max-lg:px-4">Ver en Mercado Libre</a>
            </Reveal>
          </div>
          <Link to="/nosotros#prensa" className="enlace enlace-flecha mt-8 flex w-fit text-[.95rem]">Ver las {press.length} notas publicadas</Link>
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
                {p && <Link to={`/producto/${p.slug}`} className="enlace enlace-flecha mt-5 w-fit text-[0.92rem]">Ver {p.name}</Link>}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
