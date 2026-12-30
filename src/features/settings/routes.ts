import type { Module } from '@/lib/module'

export const settings: Module = {
  id: 'settings',
  title: 'Parámetros y documentos',
  screens: [
    {
      path: '/admin/parametros',
      title: 'Parámetros y documentos',
      access: 'admin',
      group: 'Sistema',
      about: 'Las reglas del negocio, la cuenta DeUna y los textos legales. Los marcados con sensitive piden ingreso reciente y PIN (AP018).',
      refs: ['RF-OPE-02.8', 'RF-LEG-01'],
      api: [
        'GET /api/admin/settings',
        'PUT /api/admin/settings/{key}',
        'GET /api/admin/documents',
        'POST /api/admin/documents',
      ],
    },
  ],
}
