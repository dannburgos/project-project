'use client';

import { useState } from 'react';

// Navegación de muestra del sistema de Qubo: pestaña activa y paso actual
export function useQuboDsNav(initialStep: number) {
  const [activeTab, setActiveTab] = useState(0);
  const [currentStep, setCurrentStep] = useState(initialStep);

  const handleTab = (index: number) => setActiveTab(index);
  const handleStep = (step: number) => setCurrentStep(step);

  return { activeTab, currentStep, handleTab, handleStep };
}
