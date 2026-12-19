import { asset } from '@/lib/asset'

/**
 * Logo oficial de El Moringuero: el sol con la rama de moringa sobre la cinta verde.
 * Es el mismo dibujo de la etiqueta; no se arma una versión horizontal aparte.
 */
export function Logo({ variant = 'color', className = 'h-14 w-auto' }: { variant?: 'color' | 'claro'; className?: string }) {
  return (
    <img
      src={asset(`img/logo/logo-principal-${variant}.svg`)}
      alt="El Moringuero"
      className={className}
      width={528}
      height={293}
    />
  )
}
