import { asset } from '@/lib/asset'

export function Logo({ variant = 'color', className = 'h-10 w-auto' }: { variant?: 'color' | 'claro'; className?: string }) {
  return <img src={asset(`img/logo/logo-horizontal-${variant}.svg`)} alt="El Moringuero" className={className} width={574} height={100} />
}
