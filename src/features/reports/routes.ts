import type { Module } from '@/lib/module'

export const reports: Module = {
  id: 'reports',
  title: 'Ingresos y rentabilidad',
  screens: [
    {
      path: '/admin/ingresos',
      title: 'Ingresos y rentabilidad',
      access: 'admin',
      group: 'Dinero',
      about: 'Ingresos reales, ventas por producto, margen del mes, guardarraíles, indicadores y simulador.',
      refs: ['RF-FIN-02', 'RNF-ECO-01'],
      api: [
        'GET /api/admin/reports/sales/revenue',
        'GET /api/admin/reports/sales/products',
        'GET /api/admin/profitability/monthly',
        'GET /api/admin/profitability/indicators',
        'GET /api/admin/profitability/guardrails',
        'POST /api/admin/profitability/simulation',
      ],
    },
  ],
}
