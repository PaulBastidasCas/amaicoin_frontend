import { Link } from 'react-router'
import { Page } from '@/ui/Page'
import { modules } from './modules'

/** Todos los módulos con sus pantallas, y cuáles faltan. Solo existe en desarrollo, en /mapa. */
export function ModuleMap() {
  return (
    <Page title="Mapa de la PWA">
      <p>Cada pantalla pide la cuenta de su rol. Las que faltan dicen qué hay que hacer.</p>
      {modules.map(({ id, title, screens }) => (
        <section key={id}>
          <h2>
            {title}: {screens.filter(({ page }) => page).length} de {screens.length}
          </h2>
          <p>
            <code>src/features/{id}</code>
          </p>
          <ul>
            {screens.map(({ path, title: pantalla, access, page }) => (
              <li key={path}>
                {/* Una dirección con datos, como /pedidos/:id, se abre con uno cualquiera. */}
                <Link to={path.replace(/:\w+/, 'prueba')}>{pantalla}</Link> ({access}
                {page ? ', hecha' : ''})
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  )
}
