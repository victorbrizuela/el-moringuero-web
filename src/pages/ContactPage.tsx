import { Link } from 'react-router-dom'
import { site, mercadoLibreLink } from '@/config/site'
import { whatsappLink } from '@/lib/whatsapp'
import { Icon, type IconName } from '@/components/ui/Icon'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pending } from '@/components/ui/Pending'
import { usePageTitle } from '@/lib/usePageTitle'
import { HowToBuy } from '@/components/product/HowToBuy'
import { PaymentInfo } from '@/components/product/PaymentInfo'
import { Accordion } from '@/components/ui/Accordion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { generalFaq } from '@/data/learn'

export function ContactPage() {
  usePageTitle('Contacto', 'Escribinos por WhatsApp o comprá en la tienda y en Mercado Libre. Envíos a todo el país, retiro en Posadas y 5 % de descuento pagando por transferencia.')
  const channels: { icon: IconName; title: string; body: React.ReactNode; action?: React.ReactNode }[] = [
    {
      icon: 'basket',
      title: 'En nuestro sitio',
      body: 'Comprá en la tienda y pagá con Mercado Pago o por transferencia. Enviamos a todo el país y también podés retirar en Posadas.',
      action: <Link to="/tienda" className="enlace enlace-flecha">Ir a la tienda</Link>,
    },
    {
      icon: 'truck',
      title: 'En Mercado Libre',
      body: 'Nuestros productos también están en nuestra tienda de Mercado Libre.',
      action: <a href={mercadoLibreLink} target="_blank" rel="noopener" className="enlace enlace-flecha">Ir a Mercado Libre</a>,
    },
    {
      icon: 'chat',
      title: 'Por WhatsApp',
      body: 'Si tenés dudas sobre qué producto elegir, te asesoramos con gusto.',
      action: (
        <>
          <a href={whatsappLink('Hola, les escribo desde el sitio de El Moringuero.')} target="_blank" rel="noopener" className="btn btn-primario btn-chico max-w-full whitespace-normal text-center">Escribir por WhatsApp</a>
          {!site.whatsapp && <Pending label="número de WhatsApp" />}
        </>
      ),
    },
  ]
  return (
    <>
      <PageHeader kicker="Contacto" title="Dónde comprar" image={{ src: 'img/editorial/mate.webp', alt: 'Mate con moringa sobre la mesa' }}>
        Atendemos consultas por WhatsApp y hacemos envíos a todo el país.
      </PageHeader>
      <section className="contenedor grid gap-4 md:grid-cols-3 [&>*]:min-w-0">
        {channels.map((c) => (
          <div key={c.title} className="grid content-start gap-4 rounded-[var(--radius-tile)] border border-tinta/30 bg-arena p-8 md:max-lg:p-6">
            <span className="grid size-14 place-items-center rounded-full bg-lima-suave text-verde"><Icon name={c.icon} className="size-7" /></span>
            <h2 className="titulo-sm">{c.title}</h2>
            <p className="text-suave">{c.body}</p>
            {c.action && <div className="flex flex-wrap items-center gap-3 pt-2">{c.action}</div>}
          </div>
        ))}
      </section>
      <div className="contenedor pt-16 md:pt-20">
        <PaymentInfo />
      </div>
      <section aria-labelledby="por-cantidad" className="contenedor pt-16 md:pt-20">
        <div className="grid gap-6 rounded-[var(--radius-tile)] bg-verde-oscuro p-8 text-papel md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div className="grid gap-3">
            <p className="rotulo !text-lima">Empresas y emprendedores</p>
            <h2 id="por-cantidad" className="titulo-md max-w-[24ch]">Moringa en polvo por kilo, para elaborar tus productos</h2>
            <p className="max-w-[52ch] text-papel/85">Vendemos la hoja molida de nuestro campo a otras industrias y a emprendedores que trabajan con moringa. Escribinos con la cantidad y te pasamos el precio.</p>
          </div>
          <a href={whatsappLink('Hola, quería consultar por moringa en polvo por kilo para mi emprendimiento.')} target="_blank" rel="noopener" className="btn btn-lima w-fit max-w-full gap-2 whitespace-normal text-center"><Icon name="chat" className="size-5" />Pedir precio por cantidad</a>
        </div>
      </section>
      <div className="pt-16 md:pt-20">
        <HowToBuy />
      </div>
      <section id="preguntas" className="seccion scroll-mt-24">
        <div className="contenedor grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div className="self-start"><SectionHeading kicker="Ayuda" title="Preguntas frecuentes" /></div>
          <Accordion items={generalFaq} />
        </div>
      </section>
    </>
  )
}
