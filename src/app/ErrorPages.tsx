import { Link, useRouteError } from 'react-router'
import { Button } from '@/ui/Button'
import { Page } from '@/ui/Page'

export function NotFoundPage() {
  return (
    <Page title="Esa página no existe">
      <p>
        Revisa la dirección o <Link to="/">vuelve a la tienda</Link>.
      </p>
    </Page>
  )
}

/** Una pantalla falló al dibujarse, o no se pudo descargar porque se publicó otra versión. */
export function CrashPage() {
  console.error(useRouteError())
  return (
    <Page title="Esta pantalla no se pudo abrir">
      <p>Recarga la página. Si estabas haciendo un pedido, míralo en «Pedidos» antes de repetirlo.</p>
      <Button onClick={() => location.reload()}>Recargar</Button>
    </Page>
  )
}
