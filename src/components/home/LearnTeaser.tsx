import { Link } from 'react-router-dom'
import { article, recipes } from '@/data/learn'
import { asset } from '@/lib/asset'
import { Reveal } from '@/components/ui/Reveal'

/** Notas y recetas: la nota principal en un recuadro de color y, al lado, recetas con foto. */
export function LearnTeaser() {
  const withPhoto = recipes.filter((r) => r.image).slice(0, 3)
  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="mb-10 grid gap-2">
          <p className="rotulo">Notas y recetas</p>
          <h2 className="titulo-lg">Aprendé con El Moringuero</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <Link to="/aprende" className="group grid h-full content-between gap-10 rounded-2xl bg-lima-suave p-8 md:p-12">
              <div className="grid gap-4">
                <p className="pastilla bg-papel w-fit">Nota · {article.readingTime}</p>
                <h3 className="titulo-lg max-w-[16ch] transition-colors group-hover:text-verde">{article.title}</h3>
                <p className="bajada max-w-[46ch]">{article.lead}</p>
              </div>
              <span className="enlace w-fit">Leer la nota</span>
            </Link>
          </Reveal>
          <div className="grid content-start gap-6">
            {withPhoto.map((r, i) => (
              <Reveal key={r.slug} delay={i * 80}>
                <Link to={`/aprende#receta-${r.slug}`} className="group grid grid-cols-[8rem_1fr] items-center gap-5 sm:grid-cols-[10rem_1fr]">
                  <div className="foto-ambiente aspect-square">
                    <img src={asset(r.image!)} alt={r.name} loading="lazy" />
                  </div>
                  <div className="grid gap-1.5">
                    <p className="rotulo !text-[0.72rem]">Receta · {r.time}</p>
                    <h3 className="text-[1.2rem] leading-tight font-bold transition-colors group-hover:text-verde">{r.name}</h3>
                    <p className="text-[0.92rem] text-suave">Con {r.with.toLowerCase()}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-12 grid place-items-center">
          <Link to="/aprende" className="btn btn-contorno">Ver notas y recetas</Link>
        </div>
      </div>
    </section>
  )
}
