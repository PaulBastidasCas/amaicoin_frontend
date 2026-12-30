# amaicoin-frontend

La PWA de AmaiCoin: React 19, Vite y TypeScript. Habla solo con la API de `amaicoin_backend`.

**Esto es el esqueleto.** Ya funcionan la sesión, el ingreso con contraseña o con Google, la navegación por rol, los errores, la
instalación y ver el catálogo por escuela y turno. Las demás pantallas existen, con su dirección y su permiso, y dicen qué falta hacer.

## Arrancar

Necesitas Node 22.12 o superior y el backend encendido con el perfil `dev`.

1. `npm install`
2. Copia `.env.example` como `.env.local`. Para el botón de Google, pon ahí el mismo `GOOGLE_CLIENT_ID` del backend, y agrega
   `http://localhost:5173` a los orígenes autorizados de ese cliente en Google Cloud.
3. `npm run dev` y abre `http://localhost:5173`. No uses `127.0.0.1`: el backend solo acepta ese origen, y la cookie no viajaría.

Para que la tienda muestre algo, el administrador debe haber creado una escuela, un carrito, una franja para hoy y stock.

## Órdenes

- `npm run verificar`: estilo, pruebas y compilación. Es lo que corre GitHub en cada push.
- `npm run test:watch`: las pruebas mientras escribes.
- `npm run build` y `npm run preview`: la versión final. El service worker solo existe aquí, no en `dev`.
- `npm run tipos`: con el backend encendido, escribe `src/api/schema.d.ts` con los tipos de toda la API.

## Carpetas

- `src/app`: el armazón. `modules.ts` junta los módulos, en el orden en que conviene hacerlos.
- `src/features`: una carpeta por módulo, con lo de todos los roles. Son 17 y entre todos tienen las 46 pantallas y las 207 rutas de la API.
- `src/api`: la única puerta a la red, los errores, y los tipos y las llamadas que usa más de un módulo.
- `src/session`: quién ingresó y cómo se renueva su sesión.
- `src/ui`: piezas que usan todas. Los colores y los espacios están en `base.css`.
- `src/lib`: formatos, clave de solicitud y preferencias del teléfono.
- `src/test`: el backend de mentira de las pruebas.

Un módulo no usa otro: lo que comparten va en `ui`, `lib`, `api` o `session`. ESLint lo comprueba, como ArchUnit en el backend.

## Módulos

Cada carpeta de `src/features` tiene:

- `routes.ts`: sus pantallas, con la dirección, quién entra, qué se hace ahí, los requisitos del SRS y las rutas de la API que usa.
- `api.ts`: una función por cada una de esas rutas, como `ordersApi.create(datos)`. Una prueba comprueba que no falte ni sobre ninguna.
- `types.ts`: lo que se envía y lo que llega, con los mismos nombres que en Java.

Con `npm run dev` encendido, `http://localhost:5173/mapa` muestra todos los módulos, sus pantallas y cuántas faltan.

## Hacer una pantalla

1. Ábrela en `dev`: mientras no exista, dice qué hace, sus requisitos y sus rutas.
2. Crea `<Nombre>Page.tsx` en la carpeta de su módulo, con `export default`. Las consultas van en `queries.ts` y usan `api.ts`.
3. En `routes.ts`, agrégale `page: lazy(() => import('./<Nombre>Page'))`. Se descargará solo cuando alguien la abra.

`features/shop` sirve de ejemplo. Si dos módulos necesitan la misma llamada o el mismo tipo, pásalo a `src/api`, como `rewards.ts`.

## Reglas

- **Llamar a la API**: con las funciones del `api.ts` del módulo, que usan `api`, de `@/api/client`. Agrega el JWT, lo renueva si venció y convierte todo fallo en `ApiError`.
- **Errores**: se muestra `messageOf(error)`, que trae el texto del backend, y se decide con `hasCode(error, 'AP018')`. Nunca con el texto.
- **Pedir o vender**: `newRequestKey()` se llama una vez por intento, y se repite la misma clave en cada reintento.
- **Sesión**: el JWT vive en la memoria. Ni él ni nada de la sesión se guarda en `localStorage`.
- **Límites y plazos**: vienen de `usePublicConfig()` y de cada pedido. No se escribe ninguno aquí.
- **Secretos del cliente**: el código de un pedido y el `qrToken` de un invitado nunca van en la dirección de una página.
- **Guardar sin conexión**: solo los archivos de la PWA. Ninguna respuesta de la API.

## Publicar

`npm run build` deja la PWA en `dist/`. Sirve cualquier hosting de archivos con HTTPS que cumpla esto:

- Va en `app.<dominio>`, con la API en `api.<dominio>`. En dominios distintos el navegador no envía la cookie de la sesión.
- Una dirección que no es un archivo, como `/cuenta/confirmar`, responde `index.html`. Sin eso no abren los enlaces de los correos.
- `index.html` y `sw.js` se sirven con `Cache-Control: no-cache`. Lo de `assets/` se puede guardar un año.
- `VITE_API_URL` y `VITE_GOOGLE_CLIENT_ID` se definen al compilar. En el backend, `APP_PUBLIC_URL` y `CORS_ALLOWED_ORIGINS` llevan la
  dirección de la PWA.
