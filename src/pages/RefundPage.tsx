import { useState, type FormEvent } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Icon } from '@/components/ui/Icon'
import { Pending } from '@/components/ui/Pending'
import { site } from '@/config/site'
import { usePageTitle } from '@/lib/usePageTitle'
import { whatsappLink } from '@/lib/whatsapp'

/**
 * Botón de arrepentimiento (Disposición 954/2025 de la Subsecretaría de Defensa del Consumidor,
 * artículo 34 de la Ley 24.240 y 1110 del Código Civil y Comercial).
 * No guarda datos: arma el mensaje y lo abre en WhatsApp. El código del trámite lo mandamos a mano dentro de las 24 horas.
 */
const campo = 'min-h-12 w-full rounded-xl border border-linea bg-fondo px-4 text-[1rem] outline-none focus:border-tinta/50'

export function RefundPage() {
  usePageTitle('Botón de arrepentimiento', 'Si compraste en El Moringuero, podés arrepentirte dentro de los 10 días corridos desde que recibiste el pedido.')
  const [nombre, setNombre] = useState('')
  const [fecha, setFecha] = useState('')
  const [pedido, setPedido] = useState('')
  const [nota, setNota] = useState('')

  function enviar(e: FormEvent) {
    e.preventDefault()
    const texto = [
      'Hola, quiero arrepentirme de una compra (botón de arrepentimiento).',
      `Nombre: ${nombre}`,
      `Fecha de compra: ${fecha}`,
      `Productos: ${pedido}`,
      nota && `Comentario: ${nota}`,
    ].filter(Boolean).join('\n')
    window.open(whatsappLink(texto), '_blank', 'noopener')
  }

  return (
    <>
      <PageHeader kicker="Compras" title="Botón de arrepentimiento">
        Si compraste en este sitio, podés arrepentirte dentro de los 10 días corridos desde que recibiste el pedido, sin dar explicaciones.
      </PageHeader>

      <section className="contenedor grid gap-12 pb-20 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div className="grid content-start gap-7">
        <ol className="grid content-start gap-7">
          {[
            ['Completá tus datos', 'Nombre, la fecha de la compra y qué productos querés devolver. No hace falta registrarse.'],
            ['Envialo por WhatsApp', 'El mensaje ya incluye los datos que completaste.'],
            ['Te mandamos el código del trámite', 'Dentro de las 24 horas, por el mismo medio, con los pasos para la devolución. El envío de vuelta corre por nuestra cuenta.'],
          ].map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[3rem_1fr] gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-lima-suave font-serif text-xl text-verde">{i + 1}</span>
              <div className="grid gap-1">
                <h2 className="text-[1.1rem] font-bold">{t}</h2>
                <p className="text-suave">{d}</p>
              </div>
            </li>
          ))}
        </ol>
          <p className="text-[.9rem] text-suave">
            Es un derecho que dan el artículo 34 de la Ley 24.240 de Defensa del Consumidor y el artículo 1110 del Código Civil y Comercial.{' '}
            <a href="https://www.argentina.gob.ar/justicia/derechofacil/leysimple/boton-arrepentimiento" target="_blank" rel="noopener" className="enlace enlace-flecha">Más información en argentina.gob.ar</a>
          </p>
        </div>

        <form onSubmit={enviar} className="grid content-start gap-5 rounded-[var(--radius-tile)] border border-tinta/25 bg-arena p-6 md:p-8">
          <label className="grid gap-2">
            <span className="font-bold">Nombre y apellido</span>
            <input required autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} className={campo} />
          </label>
          <label className="grid gap-2">
            <span className="font-bold">Fecha de compra</span>
            <input required type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={campo} />
          </label>
          <label className="grid gap-2">
            <span className="font-bold">Qué productos querés devolver</span>
            <input required value={pedido} onChange={(e) => setPedido(e.target.value)} placeholder="Por ejemplo, Moringa 400 mg" className={campo} />
          </label>
          <label className="grid gap-2">
            <span className="font-bold">Comentario <span className="font-normal text-suave">(opcional)</span></span>
            <textarea rows={3} value={nota} onChange={(e) => setNota(e.target.value)} className={`${campo} py-3`} />
          </label>
          <button type="submit" className="btn btn-primario min-h-13 w-full gap-2"><Icon name="chat" className="size-5" />Enviar por WhatsApp</button>
          {!site.whatsapp && <Pending label="número de WhatsApp" />}
        </form>
      </section>
    </>
  )
}
