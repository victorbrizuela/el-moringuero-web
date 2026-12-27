import { Logo } from '@/components/ui/Logo'

/** Si algo falla al cargar una página: un aviso con la marca y un botón para volver a cargar. */
export function ErrorPage() {
  return (
    <main className="contenedor grid min-h-[70vh] content-center justify-items-start gap-5 py-16">
      <a href="/" aria-label="El Moringuero, inicio"><Logo className="h-16 w-auto" /></a>
      <h1 className="titulo-lg">No pudimos cargar esta página</h1>
      <p className="max-w-[48ch] text-lg text-suave">Puede pasar justo después de una actualización del sitio. Volvé a cargarla y debería aparecer.</p>
      <button type="button" onClick={() => window.location.reload()} className="btn btn-primario">Volver a cargar</button>
    </main>
  )
}
