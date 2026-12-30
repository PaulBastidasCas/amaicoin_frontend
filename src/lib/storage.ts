/** Preferencias de este teléfono. El navegador puede negar el acceso o borrarlas: nunca algo que no se pueda perder. */
export function remember(clave: string, valor: string): void {
  try {
    localStorage.setItem(`amaicoin.${clave}`, valor)
  } catch {
    // Navegación privada o sin espacio: solo no se recuerda.
  }
}

export function recall(clave: string): string | null {
  try {
    return localStorage.getItem(`amaicoin.${clave}`)
  } catch {
    return null
  }
}
