import type { Module } from '@/lib/module'

export const products: Module = {
  id: 'products',
  title: 'Productos, inventario y promociones',
  screens: [
    {
      path: '/admin/inventario',
      title: 'Inventario',
      access: 'admin',
      group: 'Venta',
      about: 'Stock por carrito, alertas, reposiciones, mermas y ajustes con su nota.',
      refs: ['RF-INV-01'],
      api: [
        'GET /api/admin/inventory',
        'GET /api/admin/inventory/alerts',
        'GET /api/admin/inventory/movements',
        'POST /api/admin/inventory/movements',
        'PUT /api/admin/inventory/{cartId}/{productId}/minimum',
      ],
    },
    {
      path: '/admin/productos',
      title: 'Productos',
      access: 'admin',
      group: 'Venta',
      about: 'Crear, editar y desactivar. Se guarda con la version leída: ante VERSION_CONFLICT, se vuelve a cargar.',
      refs: ['RF-OPE-02'],
      api: [
        'GET /api/admin/products',
        'GET /api/admin/products/{id}',
        'POST /api/admin/products',
        'PUT /api/admin/products/{id}',
        'POST /api/admin/products/images',
      ],
    },
    {
      path: '/admin/promociones',
      title: 'Promociones',
      access: 'admin',
      group: 'Venta',
      about: 'Vigencia, productos, precio en TiendaCoin y cupos.',
      refs: ['RF-MON-04'],
      api: [
        'GET /api/admin/promotions',
        'POST /api/admin/promotions',
        'PUT /api/admin/promotions/{id}',
        'GET /api/admin/promotions/{id}/products',
        'PUT /api/admin/promotions/{id}/products/{productId}',
      ],
    },
  ],
}
