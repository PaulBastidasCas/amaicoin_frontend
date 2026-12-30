import { messageOf } from '@/api/errors'
import { Button } from './Button'
import { Notice } from './Notice'

/** Cualquier error de la API, con el texto del backend. Con `onRetry`, ofrece repetir. */
export function ErrorNotice({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  return (
    <>
      <Notice kind="error">{messageOf(error)}</Notice>
      {onRetry && <Button onClick={onRetry}>Reintentar</Button>}
    </>
  )
}
