import type { Module } from '@/lib/module'

export const dispatch: Module = {
  id: 'dispatch',
  title: 'Entrega',
  screens: [
    {
      path: '/vendedor',
      title: 'Por retirar',
      access: 'vendor',
      about: 'Escanear el QR o escribir el código, ver qué cobrar y pulsar Despachado. Solo lo necesario para entregar.',
      refs: ['RF-DSP-01', 'RNF-INT-06', 'RNF-USA-03'],
      api: ['GET /api/vendor/orders', 'POST /api/vendor/orders/search', 'POST /api/vendor/orders/{id}/dispatch'],
    },
    {
      path: '/admin/sin-retirar',
      title: 'Pagados sin retirar',
      access: 'admin',
      group: 'Hoy',
      about: 'Dar otro plazo o cerrar el caso.',
      refs: ['RF-PAG-03.5'],
      api: ['GET /api/admin/unclaimed-orders', 'POST /api/admin/unclaimed-orders/{orderId}/extend'],
    },
    {
      path: '/admin/pedidos',
      title: 'Pedidos',
      access: 'admin',
      group: 'Hoy',
      about: 'Buscar por código, fechas o estudiante, ver el historial y anular con un motivo.',
      refs: ['RF-FIN-01', 'RF-PED-03'],
      api: [
        'GET /api/admin/reports/sales/orders',
        'GET /api/admin/reports/sales/orders/by-code/{code}',
        'GET /api/admin/reports/sales/orders/{id}/history',
        'POST /api/admin/orders/{id}/cancel',
      ],
    },
  ],
}
