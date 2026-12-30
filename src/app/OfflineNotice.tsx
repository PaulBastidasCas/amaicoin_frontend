import { useSyncExternalStore } from 'react'
import { Notice } from '@/ui/Notice'

function escuchar(cambio: () => void) {
  addEventListener('online', cambio)
  addEventListener('offline', cambio)
  return () => {
    removeEventListener('online', cambio)
    removeEventListener('offline', cambio)
  }
}

/** La PWA abre sin conexión, pero confirmar un pedido la necesita (RNF-DIS-02). */
export function OfflineNotice() {
  const conectado = useSyncExternalStore(escuchar, () => navigator.onLine)
  return conectado ? null : <Notice>Estás sin conexión: para pedir o pagar, conéctate primero.</Notice>
}
