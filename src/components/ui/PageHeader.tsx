import type { ReactNode } from 'react'

/** Cabecera de las páginas interiores: deja lugar para el encabezado fijo. */
export function PageHeader({ kicker, title, children }: { kicker?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="contenedor grid gap-3 pt-28 pb-10 md:gap-4 md:pt-40 md:pb-16">
      {kicker && <p className="rotulo">{kicker}</p>}
      <h1 className="titulo-xl max-w-[16ch]">{title}</h1>
      {children && <div className="max-w-[56ch] text-lg text-suave">{children}</div>}
    </div>
  )
}
