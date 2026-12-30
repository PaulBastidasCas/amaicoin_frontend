import { createBrowserRouter, type RouteObject } from 'react-router'
import { AdminMenu } from './AdminMenu'
import { CrashPage, NotFoundPage } from './ErrorPages'
import { Layout } from './Layout'
import { ModuleMap } from './ModuleMap'
import { screens } from './modules'
import { PendingScreen } from './PendingScreen'
import { RequireAccess } from './RequireAccess'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    errorElement: <CrashPage />,
    children: [
      ...screens.map((screen) => ({
        path: screen.path,
        element: (
          <RequireAccess access={screen.access}>{screen.page ? <screen.page /> : <PendingScreen screen={screen} />}</RequireAccess>
        ),
      })),
      {
        path: '/admin',
        element: (
          <RequireAccess access="admin">
            <AdminMenu />
          </RequireAccess>
        ),
      },
      ...(import.meta.env.DEV ? [{ path: '/mapa', element: <ModuleMap /> }] : []),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const createRouter = () => createBrowserRouter(routes)
