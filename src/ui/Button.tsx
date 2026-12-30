import type { ComponentProps } from 'react'
import styles from './Button.module.css'

/** `busy`: la acción está en camino. Sigue en su sitio y con el foco, pero un segundo toque no hace nada. */
export function Button({ busy = false, type = 'button', onClick, children, ...props }: ComponentProps<'button'> & { busy?: boolean }) {
  return (
    <button
      {...props}
      type={busy ? 'button' : type}
      aria-disabled={busy || undefined}
      onClick={busy ? undefined : onClick}
      className={styles.button}
    >
      {children}
    </button>
  )
}
