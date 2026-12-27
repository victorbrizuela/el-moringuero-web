import { PageHeader } from '@/components/ui/PageHeader'
import { usePageTitle } from '@/lib/usePageTitle'
import { site } from '@/config/site'

const bloques: { titulo: string; texto: string }[] = [
  { titulo: 'Qué datos pedimos', texto: 'Para un pedido te pedimos nombre y apellido, correo, teléfono y, si elegís envío, la dirección de entrega. No pedimos datos de tarjetas, porque el pago con tarjeta se hace en el sitio de Mercado Pago.' },
  { titulo: 'Para qué los usamos', texto: 'Solo para preparar y enviar tu pedido, y para escribirte por ese pedido. No los vendemos ni los compartimos con nadie más.' },
  { titulo: 'Dónde quedan', texto: 'Este sitio no guarda tus datos. Viajan cifrados a Mercado Pago, que los guarda con el pago, y a nuestro correo de pedidos. En tu navegador solo queda tu carrito, para que no lo pierdas.' },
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
