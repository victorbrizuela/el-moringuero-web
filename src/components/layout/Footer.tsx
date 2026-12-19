import { Link } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { legalNotice, site } from '@/config/site'
import { needs } from '@/data/taxonomy'

export function Footer() {
  return (
    <footer className="bg-verde text-papel/85">
      <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-20">
        <div className="col-span-2 grid content-start gap-5 md:col-span-1">
          <Logo variant="claro" className="h-20 w-auto" />
          <p className="max-w-[34ch] font-light">Moringa de cultivo propio en {site.origin}. Industria Argentina.</p>
          <p className="text-sm text-papel/60">RNE {site.rne}</p>
        </div>
        <FooterColumn title="Tienda">
          <Link to="/tienda">Todos los productos</Link>
          {needs.map((n) => (
            <Link key={n.id} to={`/tienda?para=${n.id}`}>{n.name}</Link>
          ))}
        </FooterColumn>
        <FooterColumn title="Aprendé">
          <Link to="/aprende">¿Qué es la moringa?</Link>
          <Link to="/aprende#ingredientes">Guía de ingredientes</Link>
          <Link to="/aprende#recetas">Recetas</Link>
          <Link to="/aprende#preguntas">Preguntas frecuentes</Link>
        </FooterColumn>
        <FooterColumn title="El Moringuero">
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/contacto">Dónde comprar</Link>
          <Link to="/contacto">Contacto</Link>
        </FooterColumn>
      </div>
      <div className="border-t border-papel/15">
        <div className="contenedor flex flex-col gap-3 py-6 text-xs leading-relaxed text-papel/55 md:flex-row md:justify-between">
          <p className="max-w-[90ch]">{legalNotice}</p>
          <p className="shrink-0">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title} className="grid content-start gap-3 text-[0.95rem] [&_a]:w-fit [&_a]:transition-colors [&_a:hover]:text-sol">
      <h2 className="mb-1 text-xs font-semibold tracking-[0.18em] text-papel/55 uppercase">{title}</h2>
      {children}
    </nav>
  )
}
