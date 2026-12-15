// Datos de ejemplo del prototipo de Pulso. Son supuestos para mostrar la
// idea, no datos reales de Qubo ni de ningún comercio.

export const PULSO_OFFER = {
  min: 500_000,
  max: 2_000_000,
  step: 100_000,
  // Cargo fijo de ejemplo sobre lo recibido (12 %)
  feeRate: 0.12,
  quickAmounts: [500_000, 1_000_000, 2_000_000]
} as const;

// Venta con QR del ejemplo del día bueno y del día malo, y lo que se retiene
export const PULSO_RETENTION_RATE = 0.08;

export const PULSO_SALE_EXAMPLES = {
  good: 45_000,
  bad: 10_000
} as const;

// Crédito ya desembolsado: 62 % pagado de $2.240.000
export const PULSO_CREDIT = {
  total: 2_240_000,
  paidPercent: 62,
  paid: 1_388_800,
  remaining: 851_200
} as const;

export const PULSO_WEEK_BARS = {
  normal: [40, 60, 35, 75, 55, 45, 90],
  falling: [80, 70, 50, 30, 25, 20, 15]
} as const;
