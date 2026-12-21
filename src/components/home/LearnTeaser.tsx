import { Link } from 'react-router-dom'
import { article, recipes } from '@/data/learn'
import { EditorialSplit } from './EditorialSplit'

/** Notas y recetas: foto a un lado y, al otro, la nota principal y tres recetas en lista. */
export function LearnTeaser() {
  return (
    <EditorialSplit
      image="img/editorial/infusion.webp"
      alt="Una taza de vidrio con infusión de hojas, sobre una mesa de madera al sol"
      eyebrow="Notas y recetas"
      title="Moringa en el mate, el batido y la ensalada"
      cta={{ to: '/aprende', label: 'Explorá notas y recetas' }}
      flip
    >
      <p>{article.lead}</p>
      <ul className="grid divide-y divide-tinta/20 border-y border-tinta/20 text-tinta">
        {recipes.slice(0, 3).map((r) => (
          <li key={r.slug}>
            <Link to={`/aprende#receta-${r.slug}`} className="flex items-baseline justify-between gap-4 py-3 hover:underline">
              <span className="font-bold">{r.name}</span>
              <span className="shrink-0 text-[0.85rem] text-suave">{r.time}</span>
            </Link>
          </li>
        ))}
      </ul>
    </EditorialSplit>
  )
}
