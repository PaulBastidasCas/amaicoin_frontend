import { lazy } from 'react'
import type { Module } from '@/lib/module'

export const auth: Module = {
  id: 'auth',
  title: 'Ingreso y registro',
  screens: [
    {
      path: '/ingresar',
      title: 'Ingresar',
      access: 'public',
      about: 'Con Google o con correo y contraseña.',
      refs: ['RF-AUT-01', 'RF-AUT-03', 'RF-AUT-04'],
      api: ['POST /api/auth/google', 'POST /api/auth/login', 'POST /api/auth/refresh', 'POST /api/auth/logout'],
      page: lazy(() => import('./LoginPage')),
    },
    {
      path: '/registro',
      title: 'Crear una cuenta',
      access: 'public',
      about: 'Pide correo y nombre; la contraseña se elige al abrir el enlace del correo. Responde lo mismo exista o no la cuenta. También pide otro enlace.',
      refs: ['RF-AUT-03.1', 'RF-AUT-03.8', 'RF-AUT-03.10'],
      api: ['POST /api/auth/register', 'POST /api/auth/links'],
    },
    // Las cuatro siguientes son las direcciones que escribe el backend en sus correos (AuthMailTemplates): no se cambian solas.
    {
      path: '/cuenta/confirmar',
      title: 'Confirmar el correo',
      access: 'public',
      about: 'Llega con #token=. Se elige la contraseña y queda confirmada la cuenta.',
      refs: ['RF-AUT-03.1', 'RF-AUT-03.3'],
      api: ['POST /api/auth/verify-email'],
    },
    {
      path: '/cuenta/desbloquear',
      title: 'Desbloquear la contraseña',
      access: 'public',
      about: 'Llega con #token=. Un botón lo confirma: abrir el enlace no basta, porque algunos correos lo abren solos.',
      refs: ['RF-AUT-03.6'],
      api: ['POST /api/auth/unlock'],
    },
    {
      path: '/cuenta/nueva-contrasena',
      title: 'Elegir una contraseña nueva',
      access: 'public',
      about: 'Llega con #token=. Cierra las sesiones abiertas.',
      refs: ['RF-AUT-03.10'],
      api: ['POST /api/auth/reset-password'],
    },
    {
      path: '/billetera/nuevo-pin',
      title: 'Definir otro PIN',
      access: 'public',
      about: 'Llega con #token=, para quien olvidó el PIN de su billetera.',
      refs: ['RF-AUT-05.6'],
      api: ['POST /api/auth/reset-pin'],
    },
  ],
}
