'use client';

import { useState } from 'react';

import type { PulsoChargeMedium } from '../types/pulso.types';

// Cobrar: el comercio alterna entre el QR y la llave Bre-B
export function usePulsoChargeMedium() {
  const [medium, setMedium] = useState<PulsoChargeMedium>('qr');

  return { medium, setMedium };
}
