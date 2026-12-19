import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { announcements } from './navigation'

/** Barra de avisos de arriba: una píldora petróleo con mensajes que rotan solos y flechas para pasarlos. */
export function AnnouncementBar() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = announcements.length
  const item = announcements[i]

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000)
    return () => clearInterval(t)
  }, [paused, n])

  return (
    <div className="bg-fondo px-3 pt-2.5 sm:px-[clamp(1.25rem,3.5vw,3.25rem)]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex h-10 items-center justify-between rounded-full bg-verde-oscuro px-2 text-[0.86rem] text-papel">
        <button onClick={() => setI((i - 1 + n) % n)} className="grid size-8 place-items-center rounded-full text-lima transition-colors hover:bg-papel/10" aria-label="Aviso anterior">
          <Icon name="left" className="size-4" />
        </button>
        <Link key={i} to={item.to} className="min-w-0 animate-[aparecer_.5s_ease] truncate text-center" aria-live="polite">
          <strong className="font-bold text-lima">{item.highlight}</strong>
          <span className="hidden sm:inline"> · {item.text}</span>
        </Link>
        <button onClick={() => setI((i + 1) % n)} className="grid size-8 place-items-center rounded-full text-lima transition-colors hover:bg-papel/10" aria-label="Aviso siguiente">
          <Icon name="right" className="size-4" />
        </button>
      </div>
    </div>
  )
}
