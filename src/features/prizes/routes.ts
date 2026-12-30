import type { Module } from '@/lib/module'

export const prizes: Module = {
  id: 'prizes',
  title: 'Ruleta, códigos y premios',
  screens: [
    {
      path: '/ruleta',
      title: 'Ruleta',
      access: 'student',
      about: 'Un giro gratis al día y los ganados, con sus probabilidades a la vista. El sorteo ocurre en la base: aquí solo se anima.',
      refs: ['RF-GAM-02'],
      api: ['GET /api/student/roulette/odds', 'POST /api/student/roulette/spin', 'GET /api/student/roulette/spins'],
    },
    {
      path: '/admin/premios',
      title: 'Ruleta, códigos y premios',
      access: 'admin',
      group: 'Fidelización',
      about: 'Premios de la ruleta con su peso, lotes de códigos físicos, y premios regalados o con otro plazo.',
      refs: ['RF-OPE-02.5', 'RF-OPE-02.6', 'RF-GAM-05'],
      api: [
        'GET /api/admin/roulette-prizes',
        'POST /api/admin/roulette-prizes',
        'PUT /api/admin/roulette-prizes/{id}',
        'GET /api/admin/codes',
        'POST /api/admin/codes',
        'PUT /api/admin/codes/{id}',
        'GET /api/admin/rewards',
        'POST /api/admin/rewards',
        'POST /api/admin/rewards/{id}/extend',
      ],
    },
  ],
}
