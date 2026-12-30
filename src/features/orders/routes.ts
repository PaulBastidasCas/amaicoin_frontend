import type { Module } from '@/lib/module'

export const orders: Module = {
  id: 'orders',
  title: 'Pedidos',
  screens: [
    {
      path: '/carrito',
      title: 'Carrito',
      access: 'public',
      about: 'Revisar lo elegido, usar un premio, escoger cómo pagar y confirmar. Antes de confirmar dice hasta cuándo se retira y qué pasa si no se retira. El requestKey se crea aquí y se repite en cada reintento.',
      refs: ['RF-PED-01', 'RF-PED-02', 'RF-PAG-02', 'RF-MON-03', 'RNF-USA-07'],
      api: ['POST /api/student/orders', 'POST /api/guest/orders', 'GET /api/student/rewards'],
    },
    {
      path: '/pedidos',
      title: 'Mis pedidos',
      access: 'student',
      about: 'Los abiertos primero, con lo que falta hacer en cada uno.',
      refs: ['RF-PED-01', 'RF-TUR-01.9'],
      api: ['GET /api/student/orders'],
    },
    {
      path: '/pedidos/:id',
      title: 'Pedido',
      access: 'student',
      about: 'ORD-n, QR, código secreto y plazo. Con DeUna: a dónde transferir, cuánto falta y la captura. Avisa antes de anular si contará como una falta (freeCancelUntil).',
      refs: ['RF-PED-01.11', 'RF-PED-03', 'RF-PAG-01', 'RF-DSP-01.1'],
      api: [
        'GET /api/student/orders/{id}',
        'POST /api/student/orders/{id}/receipt',
        'POST /api/student/orders/{id}/items',
        'DELETE /api/student/orders/{id}/items/{itemId}',
        'POST /api/student/orders/{id}/cancel',
      ],
    },
    {
      path: '/pedido-sin-cuenta',
      title: 'Mi pedido sin cuenta',
      access: 'public',
      about: 'El invitado envía su captura, ve su QR y su código, y reclama. El qrToken se guarda en el teléfono y se ofrece descargarlo: sin él ni el código no se entrega. Viaja en el cuerpo, nunca en la dirección.',
      refs: ['RF-PED-02', 'RF-PAG-01', 'RF-PAG-04'],
      api: ['POST /api/guest/orders/receipt', 'POST /api/guest/orders/search', 'POST /api/guest/orders/claims'],
    },
  ],
}
