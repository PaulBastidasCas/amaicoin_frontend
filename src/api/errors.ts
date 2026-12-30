/** Un dato que el backend rechazó, como `items[0].quantity`. */
export interface FieldProblem {
  field: string
  message: string
}

interface Details {
  errors?: FieldProblem[]
  retryAfter?: number
  errorId?: string
}

/**
 * Todo lo que puede salir mal al llamar a la API, con la misma forma. `message` siempre se puede mostrar: viene en español del
 * backend (`detail`) o de aquí. Para decidir qué hacer se mira `code`, nunca el texto.
 */
export class ApiError extends Error {
  /** El estado HTTP, o 0 si no hubo respuesta. */
  readonly status: number
  /** AP001 a AP022, INVALID_REQUEST, SESSION_EXPIRED… (SAD 6.6), o NETWORK si no hubo respuesta. */
  readonly code: string
  readonly errors: FieldProblem[]
  /** Segundos que pide esperar el backend con un 429 o un 503. */
  readonly retryAfter: number | undefined
  /** Con un INTERNAL_ERROR: el número que también queda en los registros del backend. */
  readonly errorId: string | undefined

  constructor(status: number, code: string, message: string, details: Details = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.errors = details.errors ?? []
    this.retryAfter = details.retryAfter
    this.errorId = details.errorId
  }

  /** ¿Puede salir bien si se repite igual? Un rechazo del negocio, no. */
  get isTemporary(): boolean {
    return this.status === 0 || this.status === 429 || this.status >= 500
  }
}

export function hasCode(error: unknown, code: string): boolean {
  return error instanceof ApiError && error.code === code
}

/** El texto para mostrar de cualquier error. */
export function messageOf(error: unknown): string {
  return error instanceof ApiError ? error.message : 'Algo falló en la aplicación. Recarga la página y vuelve a intentarlo.'
}
