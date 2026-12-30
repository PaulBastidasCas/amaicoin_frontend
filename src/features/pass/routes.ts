import type { Module } from '@/lib/module'

export const pass: Module = {
  id: 'pass',
  title: 'Pase AmaiCoin',
  screens: [
    {
      path: '/pase',
      title: 'Pase AmaiCoin',
      access: 'student',
      about: 'Los 10 niveles, las misiones y los premios. Se compra como un producto más.',
      refs: ['RF-MON-09', 'RF-PAS-01'],
      api: ['GET /api/student/pass'],
    },
    {
      path: '/admin/pase',
      title: 'Temporadas del Pase',
      access: 'admin',
      group: 'Fidelización',
      about: 'Editar niveles, misiones y premios antes de que empiece, ponerle fecha y regalar el Pase.',
      refs: ['RF-PAS-01'],
      api: [
        'GET /api/admin/pass-seasons',
        'GET /api/admin/pass-seasons/{id}',
        'GET /api/admin/pass-seasons/{id}/progress',
        'POST /api/admin/pass-seasons',
        'PUT /api/admin/pass-seasons/{id}',
        'PUT /api/admin/pass-seasons/{id}/schedule',
        'PUT /api/admin/pass-seasons/{id}/levels/{level}',
        'DELETE /api/admin/pass-seasons/{id}',
        'POST /api/admin/pass-seasons/gifts',
      ],
    },
  ],
}
