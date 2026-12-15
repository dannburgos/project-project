import { PULSO_OFFER, PULSO_RETENTION_RATE } from './example-data';

// Pesos con puntos de miles: 2000000 → "$2.000.000"
export function formatPesos(amount: number): string {
  const digits = Math.round(amount).toString();
  return `$${digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

// Lo que devuelve quien recibe `amount`: el monto más el cargo fijo
export function calculatePulsoTotal(amount: number): number {
  return Math.round(amount * (1 + PULSO_OFFER.feeRate));
}

// Lo que se retiene de una venta para abonar al crédito
export function calculatePulsoRetention(sale: number): number {
  return Math.round(sale * PULSO_RETENTION_RATE);
}

// Mantiene el monto dentro del tope y del mínimo de la oferta
export function clampPulsoAmount(amount: number): number {
  return Math.max(PULSO_OFFER.min, Math.min(PULSO_OFFER.max, amount));
}
