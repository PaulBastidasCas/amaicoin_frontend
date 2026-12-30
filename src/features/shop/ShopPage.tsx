import { useState } from 'react'
import type { CatalogProduct, LocationSummary, UpcomingTurn } from '@/api/types'
import { clock, exactCoins, money, time } from '@/lib/format'
import { recall, remember } from '@/lib/storage'
import { ErrorNotice } from '@/ui/ErrorNotice'
import { Loading } from '@/ui/Loading'
import { Notice } from '@/ui/Notice'
import { Page } from '@/ui/Page'
import { useActiveCatalog, useLocations, useTurns } from './queries'
import styles from './ShopPage.module.css'

const ESCUELA = 'escuela'

/** La primera pantalla: qué hay hoy, dónde y desde cuándo se pide (RF-CAT-01). Falta agregar al carrito. */
export default function ShopPage() {
  const escuelas = useLocations()
  const [elegida, setElegida] = useState(() => recall(ESCUELA))

  if (escuelas.isPending) return <Loading />
  if (escuelas.isError) {
    return (
      <Page title="Tienda">
        <ErrorNotice error={escuelas.error} onRetry={() => void escuelas.refetch()} />
      </Page>
    )
  }

  // Si la que recordaba ya no se atiende, vuelve a la primera.
  const escuela = escuelas.data.find(({ id }) => id === elegida) ?? escuelas.data[0]
  if (!escuela) {
    return (
      <Page title="Tienda">
        <p>Todavía no atendemos ninguna escuela.</p>
      </Page>
    )
  }

  return (
    <Page title="Qué hay hoy">
      <label className={styles.school}>
        Tu escuela
        <select
          value={escuela.id}
          onChange={({ target }) => {
            setElegida(target.value)
            remember(ESCUELA, target.value)
          }}
        >
          {escuelas.data.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <Turns key={escuela.id} escuela={escuela} />
    </Page>
  )
}

function Turns({ escuela }: { escuela: LocationSummary }) {
  const turnos = useTurns(escuela.id)
  const [elegido, setElegido] = useState<string>()

  if (turnos.isPending) return <Loading />
  if (turnos.isError) return <ErrorNotice error={turnos.error} onRetry={() => void turnos.refetch()} />

  const turno = turnos.data.find(({ scheduleId }) => scheduleId === elegido) ?? turnos.data[0]
  if (!turno) return <p>Hoy ya no quedan turnos en {escuela.name}. Se pide el mismo día, desde un rato antes de cada turno.</p>

  return (
    <>
      <fieldset className={styles.turns}>
        <legend>Turno para retirar</legend>
        {turnos.data.map(({ scheduleId, slotName, startTime, endTime }) => (
          <label key={scheduleId} className={styles.turn}>
            <input
              type="radio"
              name="turno"
              checked={scheduleId === turno.scheduleId}
              onChange={() => setElegido(scheduleId)}
            />
            <strong>{slotName}</strong>
            <span>
              {clock(startTime)} a {clock(endTime)}
            </span>
          </label>
        ))}
      </fieldset>
      <Catalog escuela={escuela} turno={turno} />
    </>
  )
}

function Catalog({ escuela, turno }: { escuela: LocationSummary; turno: UpcomingTurn }) {
  const catalogo = useActiveCatalog(escuela.id, turno)
  // La hora del teléfono solo decide qué texto mostrar: si está mal puesta, el backend igual responde AP007.
  const abierto = Date.parse(turno.ordersOpenAt) <= catalogo.dataUpdatedAt

  if (catalogo.isPending) return <Loading />
  if (catalogo.isError) return <ErrorNotice error={catalogo.error} onRetry={() => void catalogo.refetch()} />
  if (catalogo.data.length === 0) return <p>No queda nada en el carrito para este turno.</p>

  return (
    <>
      {!abierto && <Notice>Para este turno se pide desde las {time(turno.ordersOpenAt)}.</Notice>}
      <ul className={styles.products}>
        {catalogo.data.map((producto) => (
          <Product key={producto.productId} producto={producto} />
        ))}
      </ul>
    </>
  )
}

function Product({ producto }: { producto: CatalogProduct }) {
  const { productName, description, imageUrl, price, coinPrice, isSpecial, membersOnly, availableStock, reservableUnits } = producto
  return (
    <li className={styles.product}>
      {imageUrl ? <img src={imageUrl} alt="" loading="lazy" width={72} height={72} /> : <span className={styles.noImage} />}
      <div>
        <h2>{productName}</h2>
        {description && <p>{description}</p>}
        {membersOnly && <p>Solo con el Pase AmaiCoin</p>}
        <p className={styles.stock}>
          Quedan {availableStock}
          {reservableUnits < availableStock && `, puedes llevar ${reservableUnits}`}
        </p>
      </div>
      {/* Un especial se paga solo con TiendaCoin. */}
      <strong className={isSpecial ? styles.coinPrice : undefined}>{isSpecial ? exactCoins(coinPrice) : money(price)}</strong>
    </li>
  )
}
