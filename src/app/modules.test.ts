import { expect, test } from 'vitest'
import { modules } from './modules'

const codigo = import.meta.glob<string>(['../features/*/api.ts', '../api/*.ts', '../session/store.ts'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

/** Las rutas que llama un archivo, como «GET /api/admin/carts/{}/staff». */
function llamadas(archivo: string): string[] {
  const rutas = [...(codigo[archivo] ?? '').matchAll(/api\.(get|post|put|delete)(?:<[^(]*>)?\(\s*[`'](\/api\/[^`']+)/g)]
  return rutas.flatMap(([, metodo = '', ruta = '']) =>
    (ruta.includes('${area}') ? ['vendor', 'admin'] : ['']).map(
      (area) => `${metodo.toUpperCase()} ${ruta.replace('${area}', area).replace(/\$\{[^}]+\}/g, '{}')}`,
    ),
  )
}

test('cada módulo sabe llamar a las rutas de la API de sus pantallas, y a ninguna otra', () => {
  const comunes = Object.keys(codigo).filter((archivo) => !archivo.includes('/features/')).flatMap(llamadas)
  // El ingreso no pasa por `api`: lo lleva la sesión.
  comunes.push(...['google', 'login', 'refresh', 'logout'].map((ruta) => `POST /api/auth/${ruta}`))

  for (const { id, screens } of modules) {
    const propias = llamadas(`../features/${id}/api.ts`)
    const anotadas = new Set(screens.flatMap(({ api }) => api).map((ruta) => ruta.replace(/\{\w+\}/g, '{}')))
    expect(new Set([...propias, ...comunes.filter((ruta) => anotadas.has(ruta))]), id).toEqual(anotadas)
  }
})
