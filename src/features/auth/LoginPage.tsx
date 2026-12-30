import { useState, type SubmitEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { usePublicConfig } from '@/api/config'
import type { UserRole } from '@/api/types'
import { loginWithGoogle, loginWithPassword } from '@/session/store'
import { useUser } from '@/session/useSession'
import { Button } from '@/ui/Button'
import { ErrorNotice } from '@/ui/ErrorNotice'
import { Field } from '@/ui/Field'
import { Page } from '@/ui/Page'
import { GoogleButton } from './GoogleButton'
import styles from './LoginPage.module.css'

const INICIO: Record<UserRole, string> = { STUDENT: '/', VENDOR: '/vendedor', ADMIN: '/admin' }

export default function LoginPage() {
  const usuario = useUser()
  const { state } = useLocation() as { state: { from?: string } | null }
  const config = usePublicConfig()
  const [error, setError] = useState<unknown>(null)
  const [enviando, setEnviando] = useState(false)

  // Al ingresar cambia la sesión, y esta misma pantalla lleva a donde la persona quería ir.
  if (usuario) return <Navigate to={state?.from ?? INICIO[usuario.role]} replace />

  async function ingresar(accion: () => Promise<void>) {
    setError(null)
    setEnviando(true)
    try {
      await accion()
    } catch (fallo) {
      setError(fallo)
    } finally {
      setEnviando(false)
    }
  }

  function conClave(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    void ingresar(() => loginWithPassword(String(datos.get('email')).trim(), String(datos.get('password'))))
  }

  return (
    <Page title="Ingresar">
      <GoogleButton onToken={(idToken) => void ingresar(() => loginWithGoogle(idToken))} />
      {/* Si la configuración no llega, el formulario se muestra igual: el backend responde si está apagado. */}
      {config.data?.passwordLogin !== false && (
        <form className={styles.form} onSubmit={conClave}>
          <Field label="Correo" name="email" type="email" autoComplete="username" required maxLength={255} />
          <Field label="Contraseña" name="password" type="password" autoComplete="current-password" required maxLength={128} />
          <Button type="submit" busy={enviando}>
            Ingresar
          </Button>
        </form>
      )}
      {error !== null && <ErrorNotice error={error} />}
      <p>
        ¿No tienes cuenta u olvidaste tu contraseña? <Link to="/registro">Pide un enlace a tu correo</Link>.
      </p>
    </Page>
  )
}
