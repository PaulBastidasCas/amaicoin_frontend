import type { Module } from '@/lib/module'

export const wallet: Module = {
  id: 'wallet',
  title: 'Billetera y monedas',
  screens: [
    {
      path: '/billetera',
      title: 'Billetera',
      access: 'student',
      about: 'Saldo de TiendaCoin, vencimiento, historial, premios por retirar, código de invitación y canje de códigos físicos.',
      refs: ['RF-MON-01', 'RF-MON-10', 'RF-GAM-04', 'RF-GAM-05', 'RNF-USA-08'],
      api: [
        'GET /api/student/wallet',
        'GET /api/student/wallet/history',
        'GET /api/student/referral',
        'PUT /api/student/referral/referrer',
        'POST /api/student/codes/redeem',
        'GET /api/student/rewards',
      ],
    },
    {
      path: '/admin/monedas',
      title: 'Monedas y saldos',
      access: 'admin',
      group: 'Dinero',
      about: 'Ajustes con nota y PIN, movimiento, deuda en TiendaCoin y descuadres.',
      refs: ['RF-MON-08'],
      api: [
        'GET /api/admin/coin-adjustments',
        'POST /api/admin/coin-adjustments',
        'POST /api/admin/wallet-adjustments',
        'GET /api/admin/reports/money/flow',
        'GET /api/admin/reports/money/liability',
        'GET /api/admin/reports/money/mismatches',
      ],
    },
  ],
}
