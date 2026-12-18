import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'

export function NotFoundPage() {
  return (
    <div className="pb-24">
      <PageHeader kicker="Error 404" title="Esta página no existe">
        Puede que el enlace esté mal escrito o que el producto ya no esté.
      </PageHeader>
      <div className="contenedor"><Link to="/tienda" className="btn btn-primario">Ir a la tienda</Link></div>
    </div>
  )
}
