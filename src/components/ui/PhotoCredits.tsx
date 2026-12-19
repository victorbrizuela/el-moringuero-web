import { getIngredient } from '@/data/ingredients'
import type { IngredientId } from '@/types/ingredients'

/** Créditos de las fotos de ingredientes que no son propias. Las licencias piden citar autor y licencia. */
export function PhotoCredits({ ids, className = '' }: { ids: IngredientId[]; className?: string }) {
  const list = ids.map(getIngredient).filter((i) => i.image && i.credit)
  if (list.length === 0) return null
  return (
    <p className={`text-[0.72rem] text-suave ${className}`}>
      Fotos de{' '}
      {list.map((i, n) => (
        <span key={i.id}>
          {n > 0 && (n === list.length - 1 ? ' y ' : ', ')}
          {i.name.toLowerCase()}: <a href={i.credit!.url} target="_blank" rel="noopener" className="hover:underline">{i.credit!.author}, {i.credit!.license}</a>
        </span>
      ))}
      .
    </p>
  )
}
