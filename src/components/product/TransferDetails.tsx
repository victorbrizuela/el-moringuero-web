import { useEffect, useState } from 'react'
import { fetchTransferData, type TransferData } from '@/lib/transfer'
import { Icon } from '@/components/ui/Icon'

/**
 * Datos de la cuenta para transferir. Se piden recién cuando se muestra este bloque,
 * es decir, cuando alguien elige pagar por transferencia en su pedido.
 */
export function TransferDetails() {
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const [data, setData] = useState<TransferData | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    fetchTransferData().then((d) => {
      if (!alive) return
      setData(d)
      setState(d ? 'ready' : 'unavailable')
    })
    return () => { alive = false }
  }, [])

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      setTimeout(() => setCopied((c) => (c === label ? null : c)), 2000)
    } catch {
      /* Si el navegador no deja copiar, el dato igual queda a la vista. */
    }
  }

  if (state === 'loading') return <p className="rounded-xl bg-arena px-4 py-3 text-sm text-suave">Buscando los datos de la cuenta…</p>
  if (state === 'unavailable' || !data) {
    return <p className="rounded-xl bg-arena px-4 py-3 text-sm">Al recibir tu pedido te enviamos por WhatsApp los datos de la cuenta para transferir.</p>
  }

  const rows = [
    { label: 'Alias', value: data.alias, copyable: true },
    { label: 'CBU', value: data.cbu, copyable: true },
    { label: 'Titular', value: data.titular, copyable: false },
    { label: 'Banco', value: data.banco, copyable: false },
  ].filter((r) => r.value)

  return (
    <dl className="grid gap-2 rounded-xl bg-arena p-4 text-sm">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-2">
          <dt className="font-bold">{r.label}</dt>
          <dd className="cifra break-all">{r.value}</dd>
          {r.copyable ? (
            <button onClick={() => copy(r.label, r.value)} className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[0.8rem] font-bold text-verde hover:bg-papel" aria-label={`Copiar ${r.label}`}>
              <Icon name={copied === r.label ? 'check' : 'copy'} className="size-4" />
              {copied === r.label ? 'Copiado' : 'Copiar'}
            </button>
          ) : <span />}
        </div>
      ))}
    </dl>
  )
}
