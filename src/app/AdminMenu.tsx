import { Link } from 'react-router'
import { Page } from '@/ui/Page'
import { screens } from './screens'

const grupos = [...new Set(screens.flatMap(({ group }) => group ?? []))]

export function AdminMenu() {
  return (
    <Page title="Panel">
      {grupos.map((grupo) => (
        <section key={grupo}>
          <h2>{grupo}</h2>
          <ul>
            {screens
              .filter(({ group }) => group === grupo)
              .map(({ path, title }) => (
                <li key={path}>
                  <Link to={path}>{title}</Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </Page>
  )
}
