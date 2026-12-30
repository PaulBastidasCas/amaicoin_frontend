import type { Module } from '@/lib/module'

export const account: Module = {
  id: 'account',
  title: 'Mi cuenta',
  screens: [
    {
      path: '/cuenta',
      title: 'Mi cuenta',
      access: 'account',
      about: 'Nombre, alias y enlaces a lo demás. Para el estudiante, también los documentos que aceptó.',
      refs: ['RF-AUT-01.5', 'RF-LEG-01'],
      api: [
        'GET /api/account/profile',
        'PUT /api/account/profile',
        'GET /api/public/documents',
        'GET /api/student/consents',
        'PUT /api/student/consents/{code}',
      ],
    },
    {
      path: '/cuenta/seguridad',
      title: 'Contraseña y PIN',
      access: 'account',
      about: 'Cambiar la contraseña, unir Google, y crear, cambiar o confirmar el PIN. Ante un 428 (AP018), GET /api/account/pin dice qué falta.',
      refs: ['RF-AUT-05', 'RF-AUT-03.10', 'RF-AUT-01.9'],
      api: [
        'PUT /api/account/password',
        'PUT /api/account/google',
        'GET /api/account/pin',
        'PUT /api/account/pin',
        'POST /api/account/pin/confirm',
        'POST /api/account/pin/reset-link',
      ],
    },
    {
      path: '/cuenta/sesiones',
      title: 'Mis sesiones',
      access: 'account',
      about: 'Los dispositivos con la sesión abierta, y cerrarlas todas.',
      refs: ['RF-AUT-04.7'],
      api: ['GET /api/account/sessions', 'DELETE /api/account/sessions'],
    },
  ],
}
