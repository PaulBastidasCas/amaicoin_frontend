import type { Module } from '@/lib/module'

export const schools: Module = {
  id: 'schools',
  title: 'Escuelas, carritos y turnos',
  screens: [
    {
      path: '/admin/escuelas',
      title: 'Escuelas, carritos y turnos',
      access: 'admin',
      group: 'Venta',
      about: 'Qué carrito atiende qué escuela, qué día y a qué hora, quién vende y qué días no se atiende.',
      refs: ['RF-OPE-01'],
      api: [
        'GET /api/admin/locations',
        'POST /api/admin/locations',
        'PUT /api/admin/locations/{id}',
        'GET /api/admin/carts',
        'POST /api/admin/carts',
        'PUT /api/admin/carts/{id}',
        'GET /api/admin/carts/{id}/staff',
        'PUT /api/admin/carts/{id}/staff/{userId}',
        'DELETE /api/admin/carts/{id}/staff/{userId}',
        'GET /api/admin/schedules',
        'POST /api/admin/schedules',
        'PUT /api/admin/schedules/{id}',
        'GET /api/admin/days-off',
        'POST /api/admin/days-off',
        'DELETE /api/admin/days-off/{id}',
      ],
    },
  ],
}
