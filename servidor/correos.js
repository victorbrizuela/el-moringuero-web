/**
 * Mails de la tienda, en HTML con la identidad del sitio y con texto plano de respaldo.
 * Es el único lugar donde se arman: los datos salen del pedido, del catálogo (servidor/precios.js)
 * y de las variables del hosting, así cambian solos con los precios, los productos o la cuenta.
 *
 * Cada función devuelve { asunto, html, texto } y se manda con enviar() de aviso.js.
 * El HTML usa tablas y estilos en línea, que es lo que respetan Gmail, Outlook y Apple Mail.
 * Fuentes: Georgia para títulos y Helvetica/Arial para el texto (los clientes de correo no cargan las del sitio).
 */
import catalogo from './precios.js'
import { resumen, whatsappComprador } from './aviso.js'
import { llavePedido } from './acceso.js'

/** Enlace del mail al pedido: abre ese pedido directo, sin pedir el código. */
const enlace = (sitio, numero) => `${sitio}/mis-pedidos?pedido=${encodeURIComponent(numero)}&llave=${llavePedido(numero)}`

const C = {
  fondo: '#f7f2dc',
  papel: '#fffdf1',
  tinta: '#45443a',
  suave: '#66655a',
  linea: '#ddd5b8',
  verde: '#36574f',
  petroleo: '#0b3c40',
  lima: '#e4f93a',
  limaSuave: '#e5eea0',
  claro: '#fdfbef',
}
const SERIF = "Georgia, 'Times New Roman', serif"
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif"

const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const pesos = (n) => `$ ${Math.round(n).toLocaleString('es-AR')}`
const nombreDePila = (p) => String(p.comprador?.nombre || '').trim().split(/\s+/)[0] || ''

function datosCuenta() {
  return {
    alias: process.env.TRANSFERENCIA_ALIAS || '',
    cbu: process.env.TRANSFERENCIA_CBU || '',
    titular: process.env.TRANSFERENCIA_TITULAR || '',
    banco: process.env.TRANSFERENCIA_BANCO || '',
  }
}

// ---------- piezas ----------

const rotulo = (t, color = C.suave) =>
  `<div style="font-family:${SANS};font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${color};">${esc(t)}</div>`

const boton = (texto, href, { fondo = C.lima, color = C.petroleo } = {}) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;"><tr><td align="center" bgcolor="${fondo}" style="border-radius:999px;">
    <a href="${esc(href)}" target="_blank" style="display:inline-block;padding:15px 30px;font-family:${SANS};font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${color};text-decoration:none;border-radius:999px;">${esc(texto)}</a>
  </td></tr></table>`

const botones = (lista) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;"><tr>${lista
    .map((b, i) => `<td style="padding:6px ${i < lista.length - 1 ? '8px' : '0'} 6px 0;">${boton(b.texto, b.href, b)}</td>`)
    .join('')}</tr></table>`

const espacio = (h) => `<div style="height:${h}px;line-height:${h}px;font-size:1px;">&nbsp;</div>`

const parrafo = (t, extra = '') => `<p style="margin:0;font-family:${SANS};font-size:15px;line-height:24px;color:${C.tinta};${extra}">${t}</p>`

function filaDato(etiqueta, valor, { claro = false, grande = false } = {}) {
  const colorEt = claro ? C.limaSuave : C.suave
  const colorVal = claro ? C.claro : C.tinta
  return `<tr>
    <td style="padding:7px 0;font-family:${SANS};font-size:13px;color:${colorEt};width:30%;vertical-align:top;">${esc(etiqueta)}</td>
    <td style="padding:7px 0;font-family:${SANS};font-size:${grande ? 17 : 15}px;font-weight:700;color:${colorVal};word-break:break-word;">${esc(valor)}</td>
  </tr>`
}

/** Tabla del pedido con la foto de cada producto y los totales. */
function tablaPedido(p, sitio) {
  const filas = p.lineas
    .map((l) => {
      const prod = catalogo.productos[l.slug] || {}
      const foto = prod.foto
        ? `<img src="${esc(`${sitio}/${prod.foto}`)}" width="64" height="64" alt="" style="display:block;width:64px;height:64px;border-radius:10px;border:0;" />`
        : `<div style="width:64px;height:64px;border-radius:10px;background:${C.fondo};"></div>`
      return `<tr>
        <td style="padding:12px 14px 12px 0;width:64px;vertical-align:middle;">${foto}</td>
        <td style="padding:12px 0;vertical-align:middle;">
          <div style="font-family:${SANS};font-size:15px;font-weight:700;color:${C.tinta};">${esc(l.nombre)}</div>
          <div style="font-family:${SANS};font-size:13px;color:${C.suave};padding-top:2px;">${esc(prod.presentacion || '')}${prod.presentacion ? ' · ' : ''}${l.cantidad} x ${pesos(l.precio)}</div>
        </td>
        <td align="right" style="padding:12px 0 12px 12px;vertical-align:middle;font-family:${SANS};font-size:15px;color:${C.tinta};white-space:nowrap;">${pesos(l.precio * l.cantidad)}</td>
      </tr>`
    })
    .join(`<tr><td colspan="3" style="border-top:1px solid ${C.linea};font-size:1px;line-height:1px;">&nbsp;</td></tr>`)

  const total = (etiqueta, valor, fuerte = false) => `<tr>
      <td style="padding:4px 0;font-family:${SANS};font-size:${fuerte ? 16 : 14}px;${fuerte ? 'font-weight:700;' : ''}color:${fuerte ? C.tinta : C.suave};">${etiqueta}</td>
      <td align="right" style="padding:4px 0;font-family:${fuerte ? SERIF : SANS};font-size:${fuerte ? 22 : 14}px;color:${C.tinta};white-space:nowrap;">${valor}</td>
    </tr>`

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${filas}</table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${C.linea};margin-top:4px;padding-top:10px;">
      <tr><td colspan="2" style="height:10px;font-size:1px;line-height:1px;">&nbsp;</td></tr>
      ${total('Subtotal', pesos(p.subtotal))}
      ${p.descuento ? total('Descuento por transferencia', `- ${pesos(p.descuento)}`) : ''}
      ${p.entrega?.tipo === 'envio' ? total('Envío a domicilio', p.envio ? pesos(p.envio) : 'A coordinar') : total('Retiro en Posadas', 'Sin costo')}
      ${total('Total', pesos(p.total), true)}
    </table>`
}

function bloqueEntrega(p) {
  const e = p.entrega || {}
  const texto =
    e.tipo === 'retiro'
      ? 'Retiro en Posadas. Te escribimos para coordinar el día y el horario.'
      : `${esc(e.direccion)}, ${esc(e.ciudad)}, ${esc(e.provinciaNombre || e.provincia)} (${esc(e.cp)})`
  return `${rotulo(e.tipo === 'retiro' ? 'Retiro' : 'Envío')}${espacio(6)}${parrafo(texto)}`
}

/** Página completa: logo, contenido sobre papel y pie oscuro. */
function marco({ preencabezado, contenido, sitio }) {
  const m = catalogo.marca
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(m.nombre)}</title></head>
<body style="margin:0;padding:0;background:${C.fondo};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.fondo};">${esc(preencabezado)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.fondo}" style="background:${C.fondo};">
  <tr><td align="center" style="padding:28px 12px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
      <tr><td align="center" style="padding:0 0 22px;">
        <a href="${esc(sitio)}" target="_blank"><img src="${esc(`${sitio}/img/correo/logo.png`)}" width="150" height="83" alt="${esc(m.nombre)}" style="display:block;width:150px;height:auto;border:0;" /></a>
      </td></tr>
      <tr><td bgcolor="${C.papel}" style="background:${C.papel};border-radius:18px;padding:36px 32px;">
        ${contenido}
      </td></tr>
      <tr><td style="padding:22px 8px 0;" align="center">
        <p style="margin:0;font-family:${SANS};font-size:12px;line-height:19px;color:${C.suave};">
          ${esc(m.nombre)} · ${esc(m.origen)}<br />
          <a href="${esc(sitio)}/tienda" style="color:${C.verde};">Tienda</a> &nbsp;·&nbsp; <a href="${esc(sitio)}/mis-pedidos" style="color:${C.verde};">Mis pedidos</a> &nbsp;·&nbsp; <a href="${esc(sitio)}/contacto" style="color:${C.verde};">Contacto</a>
        </p>
        <p style="margin:10px 0 0;font-family:${SANS};font-size:11px;line-height:16px;color:${C.suave};">Suplementos dietarios. RNE ${esc(m.rne)}.</p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`
}

const titulo = (t) => `<h1 style="margin:0;font-family:${SERIF};font-size:30px;line-height:36px;font-weight:400;color:${C.tinta};">${t}</h1>`
const separador = () => `${espacio(26)}<div style="border-top:1px solid ${C.linea};font-size:1px;line-height:1px;">&nbsp;</div>${espacio(26)}`

// ---------- mails al comprador ----------

/** Pedido por transferencia: total, datos de la cuenta y botón para subir el comprobante. */
export function compradorTransferencia(p, sitio) {
  const cuenta = datosCuenta()
  const misPedidos = enlace(sitio, p.numero)
  const tieneCuenta = cuenta.alias || cuenta.cbu
  const bloqueCuenta = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.petroleo}" style="background:${C.petroleo};border-radius:14px;">
      <tr><td style="padding:24px 24px 18px;">
        ${rotulo('Total a transferir', C.lima)}
        <div style="font-family:${SERIF};font-size:36px;line-height:44px;color:${C.claro};padding-top:4px;">${pesos(p.total)}</div>
        ${tieneCuenta
          ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;border-top:1px solid #2c5a5d;">
              ${cuenta.alias ? filaDato('Alias', cuenta.alias, { claro: true, grande: true }) : ''}
              ${cuenta.cbu ? filaDato('CBU', cuenta.cbu, { claro: true }) : ''}
              ${cuenta.titular ? filaDato('Titular', cuenta.titular, { claro: true }) : ''}
              ${cuenta.banco ? filaDato('Banco', cuenta.banco, { claro: true }) : ''}
            </table>`
          : `<p style="margin:12px 0 0;font-family:${SANS};font-size:14px;color:${C.claro};">Te escribimos con los datos de la cuenta.</p>`}
      </td></tr>
    </table>`

  const contenido = `
    ${rotulo(`Pedido ${p.numero}`)}${espacio(10)}
    ${titulo(`Gracias por tu compra, ${esc(nombreDePila(p))}`)}${espacio(14)}
    ${parrafo(p.entrega?.tipo === 'retiro' ? 'Tu pedido quedó reservado. Lo preparamos apenas se acredite la transferencia y te escribimos para coordinar el retiro en Posadas.' : 'Tu pedido quedó reservado. Lo preparamos y despachamos apenas se acredite la transferencia.')}
    ${espacio(24)}${bloqueCuenta}${espacio(24)}
    ${parrafo('Cuando la hagas, subí el comprobante desde Mis pedidos. También podés responder este correo con la captura.', `color:${C.suave};font-size:14px;`)}
    ${espacio(18)}${boton('Subir comprobante', misPedidos)}
    ${separador()}
    ${rotulo('Tu pedido')}${espacio(4)}
    ${tablaPedido(p, sitio)}
    ${separador()}
    ${bloqueEntrega(p)}`

  const texto = [
    `Hola ${nombreDePila(p)}, gracias por tu compra. Tu pedido ${p.numero} quedó reservado. ${p.entrega?.tipo === 'retiro' ? 'Lo preparamos apenas se acredite la transferencia y te escribimos para coordinar el retiro en Posadas.' : 'Lo preparamos y despachamos apenas se acredite la transferencia.'}`,
    '',
    `Total a transferir: ${pesos(p.total)}`,
    ...(tieneCuenta ? [cuenta.alias && `Alias: ${cuenta.alias}`, cuenta.cbu && `CBU: ${cuenta.cbu}`, cuenta.titular && `Titular: ${cuenta.titular}`, cuenta.banco && `Banco: ${cuenta.banco}`].filter(Boolean) : ['Te escribimos con los datos de la cuenta.']),
    '',
    `Subí el comprobante en ${misPedidos} o respondé este correo.`,
    '',
    resumen(p, false),
  ].join('\n')

  return { asunto: `Tu pedido ${p.numero} en El Moringuero`, html: marco({ preencabezado: `Total a transferir ${pesos(p.total)}. Te dejamos los datos de la cuenta.`, contenido, sitio }), texto }
}

/** Pago aprobado en Mercado Pago. */
export function compradorPagado(p, sitio) {
  const misPedidos = enlace(sitio, p.numero)
  const contenido = `
    ${rotulo(`Pedido ${p.numero}`)}${espacio(10)}
    ${titulo(`Recibimos tu pago, ${esc(nombreDePila(p))}`)}${espacio(14)}
    ${parrafo(p.entrega?.tipo === 'retiro' ? 'Ya estamos preparando tu pedido. Te escribimos para coordinar el retiro en Posadas.' : 'Ya estamos preparando tu pedido. Te avisamos cuando salga, con el número de seguimiento.')}
    ${espacio(22)}${boton('Ver mi pedido', misPedidos)}
    ${separador()}
    ${rotulo('Tu pedido')}${espacio(4)}
    ${tablaPedido(p, sitio)}
    ${separador()}
    ${bloqueEntrega(p)}`
  const texto = `Hola ${nombreDePila(p)}, recibimos el pago de tu pedido ${p.numero} y ya lo estamos preparando.\n\nSeguilo en ${misPedidos}\n\n${resumen(p, false)}`
  return { asunto: `Recibimos tu pago · pedido ${p.numero}`, html: marco({ preencabezado: 'Ya estamos preparando tu pedido.', contenido, sitio }), texto }
}

/** Factura adjuntada desde el panel. */
export function compradorFactura(p, sitio) {
  const misPedidos = enlace(sitio, p.numero)
  const contenido = `
    ${rotulo(`Pedido ${p.numero}`)}${espacio(10)}
    ${titulo('Tu factura está lista')}${espacio(14)}
    ${parrafo(`Hola ${esc(nombreDePila(p))}, ya está la factura de tu pedido. Tocá el botón para verla y descargarla.`)}
    ${espacio(22)}${boton('Descargar factura', misPedidos)}`
  const texto = `Hola ${nombreDePila(p)}, ya está la factura de tu pedido ${p.numero}. La descargás en ${misPedidos}`
  return { asunto: `Tu factura del pedido ${p.numero}`, html: marco({ preencabezado: 'Ya podés descargarla desde Mis pedidos.', contenido, sitio }), texto }
}

// ---------- mails al vendedor ----------

/** Aviso de pedido nuevo: quién compró, cómo pagó, botones de WhatsApp y del panel. */
export function vendedorPedido(p, sitio, { pagado = false, enMiCorreo = false, pagoId = '' } = {}) {
  const wa = whatsappComprador(p.comprador?.telefono)
  const estado = pagado ? 'Pagado con Mercado Pago' : 'Esperando la transferencia'
  const colorEstado = pagado ? C.lima : C.limaSuave
  const datos = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${filaDato('Nombre', p.comprador?.nombre)}
      ${filaDato('Correo', p.comprador?.email)}
      ${filaDato('Teléfono', p.comprador?.telefono)}
      ${p.comprador?.documento ? filaDato('DNI o CUIT', p.comprador.documento) : ''}
      ${pagoId ? filaDato('Pago en Mercado Pago', pagoId) : ''}
    </table>`
  const acciones = [wa && { texto: 'WhatsApp', href: wa, fondo: C.verde, color: C.claro }, { texto: 'Abrir el panel', href: `${sitio}/panel` }].filter(Boolean)
  const nota = p.entrega?.tipo === 'envio'
    ? enMiCorreo
      ? pagado ? 'El envío ya está cargado en MiCorreo, listo para imprimir la etiqueta.' : 'El envío ya está cargado en MiCorreo. Imprimí la etiqueta cuando se acredite la transferencia.'
      : 'El envío no se cargó en MiCorreo. Cargalo a mano desde el panel de MiCorreo.'
    : ''
  const contenido = `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${colorEstado}" style="border-radius:999px;padding:6px 14px;">${rotulo(estado, C.petroleo)}</td></tr></table>
    ${espacio(14)}
    ${titulo(`Pedido nuevo · ${pesos(p.total)}`)}${espacio(6)}
    ${parrafo(`${esc(p.numero)} · ${p.pago === 'transferencia' ? 'Transferencia' : 'Mercado Pago'} · ${p.entrega?.tipo === 'retiro' ? 'Retira en Posadas' : 'Envío a domicilio'}`, `color:${C.suave};font-size:14px;`)}
    ${espacio(22)}${botones(acciones)}
    ${separador()}
    ${rotulo('Comprador')}${espacio(4)}${datos}
    ${separador()}
    ${bloqueEntrega(p)}
    ${nota ? `${espacio(12)}${parrafo(nota, `font-size:13px;color:${C.suave};`)}` : ''}
    ${separador()}
    ${rotulo('Productos')}${espacio(4)}
    ${tablaPedido(p, sitio)}`
  const texto = `${resumen(p)}${pagoId ? `\n\nPago ${pagoId} aprobado.` : ''}${nota ? `\n${nota}` : ''}\n\nPanel: ${sitio}/panel`
  const asunto = pagado ? `Pedido ${p.numero} pagado · ${pesos(p.total)}` : `Pedido ${p.numero} por transferencia · ${pesos(p.total)}`
  return { asunto, html: marco({ preencabezado: `${estado}. ${p.comprador?.nombre || ''}`, contenido, sitio }), texto }
}

/** El comprador subió el comprobante. */
export function vendedorComprobante(p, sitio) {
  const contenido = `
    ${rotulo(`Pedido ${p.numero}`)}${espacio(10)}
    ${titulo('Llegó el comprobante')}${espacio(14)}
    ${parrafo(`${esc(p.comprador?.nombre)} subió el comprobante de la transferencia por ${pesos(p.total)}. Lo ves en el panel, junto al pedido.`)}
    ${espacio(22)}${boton('Abrir el panel', `${sitio}/panel`)}`
  const texto = `${p.comprador?.nombre} subió el comprobante del pedido ${p.numero} (${pesos(p.total)}). Lo ves en ${sitio}/panel`
  return { asunto: `Comprobante del pedido ${p.numero}`, html: marco({ preencabezado: `${p.comprador?.nombre || ''} subió el comprobante.`, contenido, sitio }), texto }
}

/** Código de 6 números para entrar a Mis pedidos con el correo. */
export function codigoAcceso(codigo, sitio) {
  const contenido = `
    ${rotulo('Mis pedidos')}${espacio(10)}
    ${titulo('Tu código para entrar')}${espacio(14)}
    ${parrafo('Escribilo en la página para ver tus pedidos. Vence en 15 minutos.')}
    ${espacio(22)}
    <div style="font-family:${SERIF};font-size:40px;line-height:48px;letter-spacing:10px;color:${C.petroleo};text-align:center;">${esc(codigo)}</div>
    ${espacio(22)}
    ${parrafo('Si no lo pediste, no hace falta que hagas nada.', `color:${C.suave};font-size:14px;`)}`
  const texto = `Tu código para entrar a Mis pedidos de El Moringuero es ${codigo}. Vence en 15 minutos. Si no lo pediste, no hace falta que hagas nada.`
  return { asunto: `${codigo} es tu código de El Moringuero`, html: marco({ preencabezado: `Tu código es ${codigo}.`, contenido, sitio }), texto }
}

/** Código para entrar al panel de pedidos (segundo paso, después de la clave). */
export function codigoPanel(codigo, sitio) {
  const contenido = `
    ${rotulo('Panel de pedidos')}${espacio(10)}
    ${titulo('Código para entrar al panel')}${espacio(14)}
    ${parrafo('Alguien escribió la clave del panel. Para terminar de entrar, usá este código. Vence en 15 minutos.')}
    ${espacio(22)}
    <div style="font-family:${SERIF};font-size:40px;line-height:48px;letter-spacing:10px;color:${C.petroleo};text-align:center;">${esc(codigo)}</div>
    ${espacio(22)}
    ${parrafo('Si no fuiste vos, cambiá la clave del panel (PANEL_CLAVE).', `color:${C.suave};font-size:14px;`)}`
  const texto = `Código para entrar al panel de pedidos de El Moringuero: ${codigo}. Vence en 15 minutos. Si no fuiste vos, cambiá la clave del panel (PANEL_CLAVE).`
  return { asunto: `${codigo} es el código del panel de El Moringuero`, html: marco({ preencabezado: `Código del panel: ${codigo}.`, contenido, sitio }), texto }
}
