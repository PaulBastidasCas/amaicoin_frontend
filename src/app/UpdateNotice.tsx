import { useRegisterSW } from 'virtual:pwa-register/react'
import { Button } from '@/ui/Button'
import styles from './UpdateNotice.module.css'

const CADA_HORA = 60 * 60 * 1000

/** Avisa que hay una versión nueva. No recarga sola: alguien puede estar cerrando su caja. */
export function UpdateNotice() {
  const {
    needRefresh: [hayVersionNueva],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_, registro) {
      // Un vendedor deja la app abierta todo el turno: sin esto no se enteraría hasta volver a abrirla.
      if (registro) setInterval(() => void registro.update().catch(() => undefined), CADA_HORA)
    },
  })
  if (!hayVersionNueva) return null
  return (
    <div className={styles.notice} role="status">
      <span>Hay una versión nueva de AmaiCoin.</span>
      <Button onClick={() => void updateServiceWorker(true)}>Actualizar</Button>
    </div>
  )
}
