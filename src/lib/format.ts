/** Todo se muestra en la hora de Ecuador, sin importar cómo esté puesto el teléfono (RNF-FIA-03). */
const ZONA = 'America/Guayaquil'

const dolares = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' })
const saldo = new Intl.NumberFormat('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const fragmento = new Intl.NumberFormat('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 6 })
const hora = new Intl.DateTimeFormat('es-EC', { timeZone: ZONA, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const fecha = new Intl.DateTimeFormat('es-EC', { timeZone: ZONA, weekday: 'long', day: 'numeric', month: 'long' })

export const money = (importe: number): string => dolares.format(importe)

/** Un saldo, con 2 decimales (RNF-USA-08). */
export const coins = (cantidad: number): string => `${saldo.format(cantidad)} TC`

/** Un precio o un fragmento, con hasta 6 decimales: se cobra exactamente lo que se muestra. */
export const exactCoins = (cantidad: number): string => `${fragmento.format(cantidad)} TC`

/** De una fecha completa, como `ordersOpenAt`. */
export const time = (instante: string): string => hora.format(new Date(instante))
export const day = (instante: string): string => fecha.format(new Date(instante))

/** De una hora suelta, como `startTime`: «06:20:00» es «06:20». */
export const clock = (horaLocal: string): string => horaLocal.slice(0, 5)
