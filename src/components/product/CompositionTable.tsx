import { ValueOrPending } from '@/components/ui/Pending'
import type { Product } from '@/types/catalog'

export function CompositionTable({ product }: { product: Product }) {
  if (product.composition.length === 0) return null
  return (
    <div className="grid gap-3">
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[22rem] border-collapse text-[0.9rem] md:text-[0.95rem]">
          <thead>
            <tr className="text-left text-[0.68rem] font-semibold tracking-[0.14em] text-suave uppercase">
              <th className="pb-3 font-semibold">Qué contiene</th>
              <th className="pb-3 text-right font-semibold">Por {product.unit}</th>
              <th className="pb-3 text-right font-semibold">Por día</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {product.composition.map((row) => (
              <tr key={row.ingredient} className="border-t border-linea">
                <td className="py-3 pr-4">{row.ingredient}</td>
                <td className="py-3 text-right whitespace-nowrap"><ValueOrPending value={row.perUnit} /></td>
                <td className="py-3 pl-3 text-right whitespace-nowrap md:pl-4"><ValueOrPending value={row.perDay} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(product.servingText || product.compositionNotes) && (
        <p className="text-sm text-suave">{[product.servingText, product.compositionNotes].filter(Boolean).join('. ')}</p>
      )}
    </div>
  )
}
