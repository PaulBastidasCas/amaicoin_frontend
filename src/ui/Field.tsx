import { useId, type ComponentProps } from 'react'
import styles from './Field.module.css'

/** Un dato con su etiqueta. `error` queda unido al campo para quien usa un lector de pantalla. */
export function Field({ label, error, ...input }: ComponentProps<'input'> & { label: string; error?: string }) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input {...input} id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
      {error && <p id={`${id}-error`}>{error}</p>}
    </div>
  )
}
