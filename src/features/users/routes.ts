import type { Module } from '@/lib/module'

export const users: Module = {
  id: 'users',
  title: 'Cuentas y seguridad',
  screens: [
    {
      path: '/admin/cuentas',
      title: 'Personal y cuentas',
      access: 'admin',
      group: 'Sistema',
      about: 'Crear personal, roles, bloqueos, alias ofensivos, PIN, pausas y eliminar los datos de quien lo pide.',
      refs: ['RF-AUT-02', 'RF-PRI-01'],
      api: [
        'GET /api/admin/staff',
        'POST /api/admin/staff',
        'POST /api/admin/users/search',
        'GET /api/admin/users/{id}',
        'PUT /api/admin/users/{id}/role',
        'PUT /api/admin/users/{id}/active',
        'PUT /api/admin/users/{id}/full-name',
        'DELETE /api/admin/users/{id}/display-name',
        'POST /api/admin/users/{id}/unblock',
        'POST /api/admin/users/{id}/unlock-credentials',
        'DELETE /api/admin/users/{id}/pin',
        'DELETE /api/admin/users/{userId}/pause',
        'GET /api/admin/privacy/{userId}',
        'POST /api/admin/privacy/{userId}/anonymize',
      ],
    },
    {
      path: '/admin/seguridad',
      title: 'Seguridad y bitácora',
      access: 'admin',
      group: 'Sistema',
      about: 'Cuentas bloqueadas o fallando, y quién cambió qué.',
      refs: ['RF-AUT-02.10', 'RF-AUT-02.11'],
      api: ['GET /api/admin/audit', 'GET /api/admin/security'],
    },
  ],
}
