import type { Module } from '@/lib/module'

export const payments: Module = {
  id: 'payments',
  title: 'Pagos y comprobantes',
  screens: [
    {
      path: '/comprobantes',
      title: 'Comprobantes rechazados',
      access: 'student',
      about: 'Reclamar una vez por pedido y ver la respuesta y la devolución.',
      refs: ['RF-PAG-04'],
      api: ['GET /api/student/receipts', 'POST /api/student/receipts/{orderId}/claim'],
    },
    {
      path: '/admin/pagos',
      title: 'Pagos por validar',
      access: 'admin',
      group: 'Hoy',
      about: 'La cola de capturas. Pregunta cada minuto cuántas esperan. AP021 no es un rechazo: se muestra el aviso y se repite con confirmed.',
      refs: ['RF-PAG-01'],
      api: [
        'GET /api/admin/payments',
        'GET /api/admin/payments/waiting',
        'GET /api/admin/payments/{orderId}/receipt',
        'POST /api/admin/payments/{orderId}/validate',
        'POST /api/admin/payments/{orderId}/reject',
        'POST /api/admin/payments/reject',
        'POST /api/admin/payments/{orderId}/fix-validation',
      ],
    },
    {
      path: '/admin/reclamos',
      title: 'Reclamos',
      access: 'admin',
      group: 'Hoy',
      about: 'Volver a mirar una captura rechazada y responder una sola vez.',
      refs: ['RF-PAG-04'],
      api: ['GET /api/admin/receipt-claims', 'POST /api/admin/receipt-claims/{claimId}/resolve'],
    },
    {
      path: '/admin/devoluciones',
      title: 'Devoluciones',
      access: 'admin',
      group: 'Hoy',
      about: 'Lo pagado y no entregado: registrar la devolución o anotar que el dinero nunca llegó.',
      refs: ['RF-PAG-03'],
      api: ['GET /api/admin/refunds', 'POST /api/admin/refunds/{orderId}', 'POST /api/admin/refunds/{orderId}/missing'],
    },
  ],
}
