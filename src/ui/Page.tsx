import type { ReactNode } from 'react'
import styles from './Page.module.css'

/** El marco de toda pantalla: su título, también en la pestaña, y el mismo espacio entre las partes. */
export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.page}>
      <title>{`${title} | AmaiCoin`}</title>
      <h1>{title}</h1>
      {children}
    </div>
  )
}
