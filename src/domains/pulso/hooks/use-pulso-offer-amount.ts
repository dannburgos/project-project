'use client';

import { useState } from 'react';

import { PULSO_OFFER } from '../example-data';
import { calculatePulsoTotal, clampPulsoAmount } from '../pulso-money.util';

// Monto que pide el comercio: el total a devolver y el cargo se recalculan
// con cada cambio del selector, los botones − y + o los montos rápidos
export function usePulsoOfferAmount() {
  const [amount, setAmount] = useState<number>(PULSO_OFFER.max);

  const total = calculatePulsoTotal(amount);

  return {
    amount,
    total,
    fee: total - amount,
    setAmount: (value: number) => setAmount(clampPulsoAmount(value)),
    lower: () => setAmount(clampPulsoAmount(amount - PULSO_OFFER.step)),
    raise: () => setAmount(clampPulsoAmount(amount + PULSO_OFFER.step))
  };
}
