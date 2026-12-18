import { Link } from 'react-router-dom'
import { article, recipes } from '@/data/learn'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function LearnTeaser() {
  const withPhoto = recipes.filter((r) => r.image).slice(0, 3)
  return (
    <section className="seccion border-t border-linea">
      <div className="contenedor">
        <SectionHeading kicker="Aprendé" title={<>La moringa, <em>bien explicada</em></>} action={<Link to="/aprende" className="enlace">Ir a Aprendé</Link>} />
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <Link to="/aprende" className="group grid gap-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-tile)] bg-arena">
                <img src={asset('img/productos/moringa-400-3.webp')} srcSet={srcSet('img/productos/moringa-400-3.webp')} sizes={sizes.half} alt="Comprimidos de hoja de moringa" loading="lazy" className="absolute inset-0 size-full object-contain p-8 mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="grid gap-2">
                <p className="text-sm text-suave">{article.readingTime}</p>
                <h3 className="titulo-md transition-colors group-hover:text-terracota">{article.title}</h3>
                <p className="max-w-[56ch] text-suave">{article.lead}</p>
              </div>
            </Link>
          </Reveal>
          <div className="grid content-start gap-4">
            {withPhoto.map((r, i) => (
              <Reveal key={r.slug} delay={i * 80}>
                <Link to={`/aprende#receta-${r.slug}`} className="group grid grid-cols-[7rem_1fr] items-center gap-5 rounded-[var(--radius-tile)] p-2 transition-colors hover:bg-arena sm:grid-cols-[9rem_1fr]">
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <img src={asset(r.image!)} alt={r.name} loading="lazy" className="absolute inset-0 size-full object-cover" />
                  </div>
                  <div className="grid gap-1">
                    <p className="rotulo !text-[0.64rem]">Receta · {r.time}</p>
                    <h3 className="font-serif text-2xl leading-tight">{r.name}</h3>
                    <p className="text-sm text-suave">Con {r.with.toLowerCase()}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
