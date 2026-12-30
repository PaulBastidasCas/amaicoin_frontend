import { QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { RouterProvider } from 'react-router/dom'
import { createQueryClient } from '@/api/queryClient'
import { useUser } from '@/session/useSession'
import { createRouter } from './router'
import { UpdateNotice } from './UpdateNotice'

const router = createRouter()

export function App() {
  const usuario = useUser()
  return (
    <>
      {/* La clave cambia con la persona: al salir o al entrar otra, no queda en la memoria nada de la anterior. */}
      <PersonalData key={usuario?.id ?? 'sin-cuenta'} />
      <UpdateNotice />
    </>
  )
}

function PersonalData() {
  const [consultas] = useState(createQueryClient)
  return (
    <QueryClientProvider client={consultas}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
