import { Link } from 'react-router'
import type { Screen } from '@/lib/module'
import { Notice } from '@/ui/Notice'
import { Page } from '@/ui/Page'

/** Una pantalla por hacer. En desarrollo dice qué construir; en producción, solo que todavía no está. */
export function PendingScreen({ screen }: { screen: Screen }) {
  return (
    <Page title={screen.title}>
      <Notice>Esta pantalla todavía no está lista.</Notice>
      {import.meta.env.DEV && (
        <>
          <p>{screen.about}</p>
          <h2>Requisitos</h2>
          <p>{screen.refs.join(', ')}</p>
          <h2>Rutas de la API</h2>
          <ul>
            {screen.api.map((ruta) => (
              <li key={ruta}>
                <code>{ruta}</code>
              </li>
            ))}
          </ul>
          <p>
            <Link to="/mapa">Ver el mapa de la PWA</Link>
          </p>
        </>
      )}
    </Page>
  )
}
