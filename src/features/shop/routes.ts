import { lazy } from 'react'
import type { Module } from '@/lib/module'

export const shop: Module = {
  id: 'shop',
  title: 'Tienda',
  screens: [
    {
      path: '/',
      title: 'Tienda',
      access: 'public',
      about: 'Elegir escuela y turno, y ver lo que hay en el carrito.',
      refs: ['RF-CAT-01', 'RF-PED-01.25'],
      api: [
        'GET /api/public/config',
        'GET /api/public/locations',
        'GET /api/public/locations/{id}/turns',
        'GET /api/public/catalog',
        'GET /api/student/catalog',
      ],
      page: lazy(() => import('./ShopPage')),
    },
    {
      path: '/promociones',
      title: 'Promociones y tienda digital',
      access: 'public',
      about: 'Promociones, productos especiales y, con cuenta, lo digital: prendas, corazones, Pase y cambio de personaje. El invitado los ve; para comprarlos crea una cuenta (AP022).',
      refs: ['RF-CAT-02', 'RF-MON-04', 'RF-PED-02.11'],
      api: [
        'GET /api/public/promotions',
        'GET /api/student/promotions',
        'GET /api/public/digital-catalog',
        'GET /api/student/digital-catalog',
      ],
    },
  ],
}
