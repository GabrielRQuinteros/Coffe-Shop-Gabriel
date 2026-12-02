const arsNumber = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

/** 13900 → "$13.900" */
export function formatPrice(value: number): string {
  return `$${arsNumber.format(value)}`;
}

/** Aplica un descuento porcentual y redondea al peso. */
export function applyDiscount(value: number, percent: number): number {
  return Math.round(value * (1 - percent / 100));
}

/** Arma la lista de segmentos (lleno / vacío) para el indicador de intensidad. */
export function intensityScale(level: number, max = 5): boolean[] {
  return Array.from({ length: max }, (_, i) => i < level);
}
