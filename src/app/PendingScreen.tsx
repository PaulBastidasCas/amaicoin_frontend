import { Notice } from '@/ui/Notice'
import { Page } from '@/ui/Page'
import type { Screen } from './screens'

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
        </>
      )}
    </Page>
  )
}
