import type { ReactNode } from 'react'
import styles from './Notice.module.css'

/** Un aviso. `error` se anuncia de inmediato a quien usa un lector de pantalla. */
export function Notice({ kind = 'info', children }: { kind?: 'info' | 'error'; children: ReactNode }) {
  return (
    <div className={`${styles.notice} ${styles[kind]}`} role={kind === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}
