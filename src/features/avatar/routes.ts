import type { Module } from '@/lib/module'

export const avatar: Module = {
  id: 'avatar',
  title: 'Personaje y concurso',
  screens: [
    {
      path: '/avatar',
      title: 'Mi personaje',
      access: 'student',
      about: 'Las capas llegan ordenadas de atrás hacia adelante. Armario por espacios y cambio de personaje, con el precio que se mostró.',
      refs: ['RF-AVA-01', 'RF-AVA-03'],
      api: [
        'GET /api/student/avatar',
        'GET /api/student/avatar/wardrobe',
        'PUT /api/student/avatar/items/{productId}',
        'DELETE /api/student/avatar/items/{productId}',
        'GET /api/student/character',
        'PUT /api/student/character',
      ],
    },
    {
      path: '/concurso',
      title: 'Concurso de avatares',
      access: 'student',
      about: 'Un voto al mes.',
      refs: ['RF-AVA-02'],
      api: [
        'GET /api/student/avatar-contest',
        'GET /api/student/avatar-contest/candidates',
        'POST /api/student/avatar-contest/votes',
      ],
    },
    {
      path: '/admin/avatar',
      title: 'Espacios del avatar',
      access: 'admin',
      group: 'Fidelización',
      about: 'Los espacios donde se ponen las prendas y el orden de sus capas.',
      refs: ['RF-AVA-01'],
      api: ['GET /api/admin/avatar-slots', 'POST /api/admin/avatar-slots', 'PUT /api/admin/avatar-slots/{code}'],
    },
  ],
}
