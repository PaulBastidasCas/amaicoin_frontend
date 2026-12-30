import type { Module } from '@/lib/module'

export const cash: Module = {
  id: 'cash',
  title: 'Caja y venta directa',
  screens: [
    {
      path: '/vendedor/caja',
      title: 'Caja',
      access: 'vendor',
      about: 'Abrir y cerrar el turno. Al cerrar se cuentan el efectivo y los productos: mientras se cuenta, no se muestra el stock ni lo esperado (RN-81).',
      refs: ['RF-TUR-02'],
      api: [
        'GET /api/vendor/cash-sessions/turns',
        'GET /api/vendor/cash-sessions',
        'POST /api/vendor/cash-sessions',
        'GET /api/vendor/cash-sessions/{id}',
        'GET /api/vendor/cash-sessions/{id}/products-to-count',
        'POST /api/vendor/cash-sessions/{id}/close',
      ],
    },
    {
      path: '/vendedor/ventas',
      title: 'Venta directa',
      access: 'vendor',
      about: 'Lo que se vende sin la app, producto por producto, con un requestKey por venta.',
      refs: ['RF-TUR-02.7', 'RF-TUR-02.8'],
      api: [
        'GET /api/vendor/direct-sales',
        'GET /api/vendor/direct-sales/products',
        'POST /api/vendor/direct-sales',
        'POST /api/vendor/direct-sales/{id}/void',
      ],
    },
    {
      path: '/admin/cajas',
      title: 'Cajas y diferencias',
      access: 'admin',
      group: 'Hoy',
      about: 'Todas las cajas, y los productos que no cuadraron al contar.',
      refs: ['RF-TUR-02.6', 'RF-TUR-02.11'],
      api: [
        'GET /api/admin/cash-sessions',
        'GET /api/admin/cash-sessions/turns',
        'GET /api/admin/cash-sessions/{id}',
        'POST /api/admin/cash-sessions',
        'GET /api/admin/cash-sessions/{id}/products-to-count',
        'POST /api/admin/cash-sessions/{id}/close',
        'GET /api/admin/reports/sales/stock-differences',
      ],
    },
  ],
}
