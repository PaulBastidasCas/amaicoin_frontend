/**
 * La clave de una solicitud: se crea una vez por intento y se repite en cada reintento, para no pedir ni cobrar dos veces
 * (RNF-INT-09). En el pedido de un invitado es además su único secreto. No usa randomUUID, que solo existe con HTTPS.
 */
export function newRequestKey(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('')
}
