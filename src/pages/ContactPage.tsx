import { site } from '@/config/site'
import { whatsappLink } from '@/lib/whatsapp'
import { Icon, type IconName } from '@/components/ui/Icon'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pending, ValueOrPending } from '@/components/ui/Pending'
import { usePageTitle } from '@/lib/usePageTitle'
import { HowToBuy } from '@/components/product/HowToBuy'
import { PaymentInfo } from '@/components/product/PaymentInfo'
import { Accordion } from '@/components/ui/Accordion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { generalFaq } from '@/data/learn'

export function ContactPage() {
  usePageTitle('Contacto')
  const channels: { icon: IconName; title: string; body: React.ReactNode; action?: React.ReactNode }[] = [
    {
      icon: 'pin',
      title: 'En Posadas',
      body: <>Armás el pedido en este sitio y lo cerramos por WhatsApp, con envío o retiro. Zona de entrega <ValueOrPending value={site.deliveryArea} />.</>,
    },
    {
      icon: 'truck',
      title: 'En el resto del país',
      body: 'Enviamos a toda la Argentina por Mercado Libre.',
      action: site.mercadoLibreUrl ? <a href={site.mercadoLibreUrl} target="_blank" rel="noopener" className="enlace">Ir a Mercado Libre</a> : <Pending label="link de la tienda de Mercado Libre" />,
    },
    {
      icon: 'chat',
      title: 'Por WhatsApp',
      body: 'Contanos qué buscás y te ayudamos a elegir.',
      action: (
        <>
          <a href={whatsappLink('Hola, les escribo desde el sitio de El Moringuero.')} target="_blank" rel="noopener" className="btn btn-primario btn-chico">Escribir por WhatsApp</a>
          {!site.whatsapp && <Pending label="número de WhatsApp" />}
        </>
      ),
    },
  ]
  return (
    <>
      <PageHeader kicker="Contacto" title="Dónde comprar">
        Respondemos por WhatsApp y enviamos a todo el país.
      </PageHeader>
      <section className="contenedor grid gap-4 md:grid-cols-3">
        {channels.map((c) => (
          <div key={c.title} className="grid content-start gap-4 rounded-2xl border border-tinta/30 bg-arena p-8">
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
      <div className="pt-16 md:pt-20">
        <HowToBuy />
      </div>
      <section className="seccion">
        <div className="contenedor grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div className="self-start"><SectionHeading kicker="Preguntas" title="Antes de escribirnos" /></div>
          <Accordion items={generalFaq} />
        </div>
      </section>
    </>
  )
}
