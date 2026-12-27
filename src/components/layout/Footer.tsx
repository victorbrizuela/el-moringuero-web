import { Link } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'
import { legalNotice, mercadoLibreLink, site } from '@/config/site'
import { lines } from '@/data/taxonomy'
import { whatsappLink } from '@/lib/whatsapp'
import { Pending } from '@/components/ui/Pending'

export function Footer() {
  return (
    <footer className="border-t border-linea bg-fondo">
      {/* Franja de contacto */}
      <div className="border-b border-linea">
        <div className="contenedor flex flex-col items-start justify-between gap-5 py-10 md:flex-row md:items-center">
          <div className="grid gap-1">
            <h2 className="titulo-md">¿Tenés alguna consulta?</h2>
            <p className="text-suave">Te asesoramos por WhatsApp para que elijas el producto que mejor se adapta a vos.</p>
          </div>
          <a href={whatsappLink('Hola, les escribo desde el sitio de El Moringuero.')} target="_blank" rel="noopener" className="btn btn-primario"><Icon name="chat" className="size-5" />Consultar</a>
        </div>
      </div>

      <div className="contenedor grid gap-12 py-14 md:grid-cols-[1.1fr_2fr]">
        <div className="grid content-start justify-items-start gap-5">
          <Link to="/" aria-label="El Moringuero, inicio"><Logo className="h-24 w-auto" /></Link>
          <p className="max-w-[32ch] text-suave">Moringa de cultivo propio en {site.origin}, en el entorno de la selva misionera.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          <FooterColumn title="Tienda">
            <Link to="/tienda">Todos los productos</Link>
            {lines.map((l) => <Link key={l.id} to={`/tienda?linea=${l.id}`}>{l.name}</Link>)}
          </FooterColumn>
          <FooterColumn title="Conocé">
            <Link to="/moringa">La moringa</Link>
            <Link to="/ingredientes">Ingredientes</Link>
            <Link to="/recetas">Recetas</Link>
            <Link to="/contacto#preguntas">Preguntas frecuentes</Link>
          </FooterColumn>
          <FooterColumn title="El Moringuero">
            <Link to="/nosotros">Nuestra historia</Link>
            <Link to="/contacto#como-pagar">Cómo pagar</Link>
            <Link to="/contacto">Dónde comprar</Link>
            <Link to="/contacto#por-cantidad">Venta por kilo</Link>
            <a href={mercadoLibreLink} target="_blank" rel="noopener">Tienda en Mercado Libre</a>
          </FooterColumn>
        </div>
      </div>

      <div className="contenedor pb-10">
        <p className="rounded-xl border border-tinta/60 px-5 py-4 text-center text-[0.72rem] leading-relaxed font-bold tracking-[0.06em] uppercase">{legalNotice}</p>
        <div className="mt-6 flex flex-col gap-2 text-sm text-suave md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p>{site.name} · {site.origin}</p>
            {site.dataFiscalUrl ? (
              <a href={site.dataFiscalUrl} target="_blank" rel="noopener" aria-label="Data Fiscal de ARCA">
                <img src="https://www.afip.gob.ar/images/f960/DATAWEB.jpg" alt="" width={40} height={54} loading="lazy" />
              </a>
            ) : (
              <Pending label="Data Fiscal de ARCA" />
            )}
          </div>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/mis-pedidos" className="underline underline-offset-4">Mis pedidos</Link>
            <Link to="/arrepentimiento" className="font-bold text-tinta underline underline-offset-4">Botón de arrepentimiento</Link>
            <Link to="/privacidad" className="underline underline-offset-4">Privacidad</Link>
            <span>RNE {site.rne} · © {new Date().getFullYear()}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title} className="grid content-start gap-2.5 text-[0.95rem] [&_a]:w-fit [&_a]:transition-colors [&_a:hover]:text-verde [&_a:hover]:underline">
      <h2 className="mb-1 font-bold">{title}</h2>
      {children}
    </nav>
  )
}
