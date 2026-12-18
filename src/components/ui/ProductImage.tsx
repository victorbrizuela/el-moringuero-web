import { asset } from '@/lib/asset'

/** Foto de producto en marco cuadrado uniforme. Todas las fotos vienen normalizadas a 1200 x 1200. */
export function ProductImage({ src, alt, className = '', eager = false }: { src?: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <div className={`marco-producto ${className}`}>
      {src ? (
        <img src={asset(src)} alt={alt} width={1200} height={1200} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center font-serif text-xl text-suave italic">Próximamente</div>
      )}
    </div>
  )
}
