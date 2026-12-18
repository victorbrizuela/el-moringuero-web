import { Link } from 'react-router-dom'
import { whatsappLink } from '@/lib/whatsapp'
import { Icon } from '@/components/ui/Icon'

/** Cierre de la portada: ayuda para elegir, sin apuro. */
export function HelpBand() {
  return (
    <section className="py-20 md:py-28">
      <div className="contenedor">
        <div className="grid gap-8 rounded-[2rem] bg-arena px-6 py-14 text-center md:px-16 md:py-20">
          <p className="rotulo">Te ayudamos a elegir</p>
          <h2 className="titulo-lg mx-auto max-w-[20ch]">Contanos qué buscás y te decimos <em>con cuál empezar</em></h2>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={whatsappLink('Hola, quiero que me ayuden a elegir un producto de El Moringuero.')} target="_blank" rel="noopener" className="btn btn-primario"><Icon name="chat" />Escribinos por WhatsApp</a>
            <Link to="/tienda" className="btn btn-contorno">Ver todos los productos</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
