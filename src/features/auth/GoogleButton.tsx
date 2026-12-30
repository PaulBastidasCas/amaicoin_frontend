import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Notice } from '@/ui/Notice'

const CLIENTE = import.meta.env.VITE_GOOGLE_CLIENT_ID
const GUION = 'https://accounts.google.com/gsi/client'

interface GoogleIdentity {
  initialize(opciones: { client_id: string; callback: (respuesta: { credential: string }) => void }): void
  renderButton(lugar: HTMLElement, opciones: { theme: string; size: string; text: string; locale: string }): void
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleIdentity } }
  }
}

let carga: Promise<void> | null = null

/** El programa de Google se descarga solo en esta pantalla. Si falla, se puede volver a intentar. */
function cargar(): Promise<void> {
  carga ??= new Promise<void>((listo, fallo) => {
    const guion = document.createElement('script')
    guion.src = GUION
    guion.async = true
    guion.onload = () => listo()
    guion.onerror = () => {
      guion.remove()
      carga = null
      fallo(new Error('No se pudo descargar el botón de Google'))
    }
    document.head.append(guion)
  })
  return carga
}

/** El botón lo dibuja Google. Entrega un ID token que el backend comprueba (RF-AUT-01). */
export function GoogleButton({ onToken }: { onToken: (idToken: string) => void }) {
  const lugar = useRef<HTMLDivElement>(null)
  const [fallo, setFallo] = useState(false)
  const recibir = useEffectEvent(onToken)

  useEffect(() => {
    if (!CLIENTE) return
    let montado = true
    cargar().then(
      () => {
        const google = window.google?.accounts.id
        if (!montado || !google || !lugar.current) return
        google.initialize({ client_id: CLIENTE, callback: ({ credential }) => recibir(credential) })
        google.renderButton(lugar.current, { theme: 'outline', size: 'large', text: 'continue_with', locale: 'es' })
      },
      () => montado && setFallo(true),
    )
    return () => {
      montado = false
    }
  }, [])

  if (!CLIENTE) return import.meta.env.DEV ? <Notice>Falta VITE_GOOGLE_CLIENT_ID para mostrar el botón de Google.</Notice> : null
  if (fallo) return <Notice>El botón de Google no cargó. Recarga la página o usa tu contraseña.</Notice>
  return <div ref={lugar} />
}
