import { createElement } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'
import { AdminMenu } from './AdminMenu'
import { CrashPage, NotFoundPage } from './ErrorPages'
import { Layout } from './Layout'
import { PendingScreen } from './PendingScreen'
import { ready } from './ready'
import { RequireAccess } from './RequireAccess'
import { screens } from './screens'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    errorElement: <CrashPage />,
    children: [
      ...screens.map((screen) => {
        const Page = ready[screen.path]
        return {
          path: screen.path,
          element: (
            <RequireAccess access={screen.access}>
              {Page ? createElement(Page) : <PendingScreen screen={screen} />}
            </RequireAccess>
          ),
        }
      }),
      {
        path: '/admin',
        element: (
          <RequireAccess access="admin">
            <AdminMenu />
          </RequireAccess>
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const createRouter = () => createBrowserRouter(routes)
