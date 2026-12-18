import { Link } from 'react-router-dom'
import { getProduct } from '@/lib/catalog'
import { formatPrice } from '@/lib/format'
import { asset, sizes, srcSet } from '@/lib/asset'
import { Icon } from '@/components/ui/Icon'

/** Tarjeta flotante sobre la foto de portada, solo en pantallas grandes. */
export function HeroProductCard({ slug }: { slug: string }) {
  const p = getProduct(slug)
  if (!p || p.price === null) return null
  return (
    <Link to={`/producto/${p.slug}`} className="group absolute right-[clamp(1.25rem,4vw,3rem)] bottom-20 hidden w-[19rem] animate-[subir_1s_.6s_var(--ease-suave)_both] items-center gap-4 rounded-2xl bg-papel/90 p-3 pr-5 text-tinta shadow-[0_24px_60px_-20px_rgba(0,0,0,.45)] backdrop-blur-md transition-transform hover:-translate-y-1 lg:flex">
      <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-arena">
        <img src={asset(p.images[0])} srcSet={srcSet(p.images[0])} sizes={sizes.thumb} alt="" className="absolute inset-0 size-full object-contain p-1.5 mix-blend-multiply" />
      </span>
      <span className="grid gap-0.5">
        <span className="rotulo !text-[0.6rem]">Lo más elegido</span>
        <span className="font-serif text-xl leading-tight">{p.name}</span>
        <span className="cifra text-sm text-suave">{formatPrice(p.price)}</span>
      </span>
      <Icon name="arrow" className="ml-auto size-4 text-suave transition-transform group-hover:translate-x-1" />
    </Link>
  )
}
