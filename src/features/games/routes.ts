import type { Module } from '@/lib/module'

export const games: Module = {
  id: 'games',
  title: 'Juegos y rankings',
  screens: [
    {
      path: '/juegos',
      title: 'Juegos',
      access: 'student',
      about: 'Juegos encendidos con sus niveles y corazones, perfil, premios ganados y pausa voluntaria. Dice cuánto se puede ganar hoy (coinsLeftToday) antes de empezar.',
      refs: ['RF-GAM-01', 'RF-GAM-07', 'RF-GAM-09', 'RF-GAM-10', 'RF-LEG-01'],
      api: [
        'GET /api/student/games',
        'GET /api/student/game-profile',
        'GET /api/student/game-profile/prizes',
        'GET /api/student/pause',
        'POST /api/student/pause',
      ],
    },
    {
      path: '/juegos/:code',
      title: 'Partida',
      access: 'student',
      about: 'Un juego por carpeta. La dificultad viene del nivel, no se escribe aquí. Si finish se queda sin respuesta, se repite: devuelve el mismo resultado.',
      refs: ['RF-GAM-06', 'RF-GAM-09'],
      api: [
        'POST /api/student/games/{code}/sessions',
        'GET /api/student/games/sessions/current',
        'POST /api/student/games/sessions/{id}/finish',
        'POST /api/student/games/sessions/{id}/abandon',
      ],
    },
    {
      path: '/rankings',
      title: 'Rankings',
      access: 'student',
      about: 'El semanal de compras, el de cada juego y los podios.',
      refs: ['RF-GAM-03', 'RF-GAM-08'],
      api: [
        'GET /api/student/rankings/weekly',
        'GET /api/student/rankings/games/{code}',
        'GET /api/student/rankings/podiums',
        'GET /api/student/rankings/podiums/avatar',
      ],
    },
    {
      path: '/admin/juegos',
      title: 'Juegos',
      access: 'admin',
      group: 'Fidelización',
      about: 'Encender, calibrar niveles y revisar partidas y jugadores sospechosos.',
      refs: ['RF-GAM-07', 'RF-GAM-09'],
      api: [
        'GET /api/admin/games',
        'POST /api/admin/games',
        'PUT /api/admin/games/{code}',
        'PUT /api/admin/games/{code}/levels',
        'GET /api/admin/games/reports/usage',
        'GET /api/admin/games/reports/sessions',
        'GET /api/admin/games/reports/players',
        'POST /api/admin/games/sessions/{id}/void',
        'POST /api/admin/games/{code}/players/{userId}/reset',
      ],
    },
  ],
}
