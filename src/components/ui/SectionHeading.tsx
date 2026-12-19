import { Reveal } from '@/components/ui/Reveal'
import type { ReactNode } from 'react'

export function SectionHeading({ kicker, title, children, action, align = 'left' }: { kicker?: string; title: ReactNode; children?: ReactNode; action?: ReactNode; align?: 'left' | 'center' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`mb-10 flex flex-col gap-5 md:mb-14 ${centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className={`grid gap-3 ${centered ? 'justify-items-center' : ''}`}>
        {kicker && <p className="rotulo">{kicker}</p>}
        <h2 className="titulo-lg max-w-[18ch]">{title}</h2>
        {children && <p className={`max-w-[52ch] text-suave ${centered ? 'mx-auto' : ''}`}>{children}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
