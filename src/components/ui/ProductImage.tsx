import { asset, sizes, srcSet } from '@/lib/asset'

/** Foto de producto en marco cuadrado uniforme. Todas las fotos vienen a 1200 x 1200, con fondo transparente y sombra. */
export function ProductImage({ src, hoverSrc, alt, className = '', eager = false, size = sizes.quarter, fill = false }: { src?: string; hoverSrc?: string; alt: string; className?: string; eager?: boolean; size?: string; fill?: boolean }) {
  return (
    <div className={`marco-producto ${fill ? 'relleno' : ''} ${className}`}>
      {src && hoverSrc && (
        <img src={asset(hoverSrc)} srcSet={srcSet(hoverSrc)} sizes={size} alt="" aria-hidden="true" width={1200} height={1200} loading="lazy" decoding="async" className="hidden opacity-0 group-hover:opacity-100 [transition:opacity_.5s,transform_.7s] [@media(hover:hover)]:block" />
      )}
      {src ? (
        <img src={asset(src)} srcSet={srcSet(src)} sizes={size} alt={alt} width={1200} height={1200} loading={eager ? 'eager' : 'lazy'} decoding="async" className={hoverSrc ? 'group-hover:opacity-0 [transition:opacity_.5s,transform_.7s]' : undefined} />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center font-serif text-xl text-suave italic">Próximamente</div>
      )}
    </div>
  )
}
