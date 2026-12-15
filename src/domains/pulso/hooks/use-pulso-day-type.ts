'use client';

import { useState } from 'react';

import { PULSO_SALE_EXAMPLES } from '../example-data';
import { calculatePulsoRetention } from '../pulso-money.util';
import type { PulsoDayType } from '../types/pulso.types';

// Día bueno o día malo en «Así se paga»: la misma regla del 8 % sobre una venta
// grande o una pequeña
export function usePulsoDayType() {
  const [dayType, setDayType] = useState<PulsoDayType>('good');

  const sale = PULSO_SALE_EXAMPLES[dayType];
  const retention = calculatePulsoRetention(sale);

  return {
    dayType,
    setDayType,
    sale,
    retention,
    kept: sale - retention
  };
}
