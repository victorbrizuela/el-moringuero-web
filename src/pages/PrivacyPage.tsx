import { PageHeader } from '@/components/ui/PageHeader'
import { usePageTitle } from '@/lib/usePageTitle'
import { site } from '@/config/site'

const bloques: { titulo: string; texto: string }[] = [
  { titulo: 'Qué datos pedimos', texto: 'Para un pedido te pedimos nombre y apellido, DNI o CUIT, correo, teléfono y, si elegís envío, la dirección de entrega. Nunca te pedimos los datos de tu tarjeta.' },
  { titulo: 'Para qué los usamos', texto: 'Para preparar y enviar tu pedido, facturarlo y escribirte por ese pedido. Para el envío, tu nombre, teléfono y dirección van a Correo Argentino. No los vendemos ni los usamos para otra cosa.' },
  { titulo: 'Dónde quedan', texto: 'Guardamos cada pedido en un almacenamiento privado, para que puedas seguirlo en Mis pedidos con tu número de pedido y tu correo. Si pagás con Mercado Pago, también quedan con el pago. En tu navegador solo queda tu carrito.' },
  { titulo: 'Tus derechos', texto: 'Podés pedirnos ver, corregir o borrar tus datos cuando quieras, escribiéndonos por WhatsApp o por correo. La Ley 25.326 de Protección de los Datos Personales te ampara, y la Agencia de Acceso a la Información Pública es el organismo de control.' },
]

export function PrivacyPage() {
  usePageTitle('Privacidad', `Cómo usa ${site.name} los datos de tus pedidos.`)
  return (
    <>
      <PageHeader kicker="Privacidad" title="Tus datos, cuidados">
        Cómo usamos los datos que nos das al comprar.
      </PageHeader>
      <section className="contenedor grid max-w-3xl gap-10 pb-20">
        {bloques.map((b) => (
          <div key={b.titulo} className="grid gap-2">
            <h2 className="titulo-sm">{b.titulo}</h2>
            <p className="text-[1.05rem] text-tinta/85">{b.texto}</p>
          </div>
        ))}
      </section>
    </>
  )
}
