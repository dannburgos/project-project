'use client';

import type { CSSProperties } from 'react';

import { QuboIcon } from '@/components/atoms/qubo-icon';
import type { QuboSystemComponents } from '@/content/qubo-story.types';
import { useQuboDsNav } from '@/hooks/use-qubo-ds-nav';
import { cn } from '@/lib/utils';

type QuboDsNavProps = {
  navigation: QuboSystemComponents['navigation'];
};

// Navegación de muestra: los pasos y las pestañas se pueden tocar
export function QuboDsNav({ navigation }: QuboDsNavProps) {
  const { activeTab, currentStep, handleTab, handleStep } = useQuboDsNav(
    navigation.currentStep
  );
  const steps = Array.from(
    { length: navigation.stepCount },
    (_, index) => index + 1
  );
  const stepText = navigation.stepLabel
    .replace('{current}', String(currentStep))
    .replace('{total}', String(navigation.stepCount));

  return (
    <div className="qb-ds-nav">
      <div className="qb-ds-nav__header">
        <span className="qb-ds-nav__back">‹ {navigation.back}</span>
        <span className="qb-ds-nav__title">{navigation.header}</span>
      </div>
      <div className="qb-ds-nav__steps">
        <span className="qb-ds__muted" aria-live="polite">
          {stepText}
        </span>
        <span className="qb-ds-nav__track">
          {steps.map(step => (
            <button
              key={step}
              type="button"
              className={cn(
                'qb-ds-nav__step',
                step <= currentStep && 'qb-ds-nav__step--done'
              )}
              aria-label={navigation.stepAction.replace('{step}', String(step))}
              aria-current={step === currentStep ? 'step' : undefined}
              onClick={() => handleStep(step)}
            />
          ))}
        </span>
      </div>
      <div
        className="qb-ds-nav__tabs"
        style={
          {
            '--tab': activeTab,
            '--tabs': navigation.tabs.length
          } as CSSProperties
        }
      >
        <span className="qb-ds-nav__indicator" aria-hidden="true" />
        {navigation.tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            className={cn(
              'qb-ds-nav__tab',
              index === activeTab && 'qb-ds-nav__tab--active'
            )}
            aria-pressed={index === activeTab}
            onClick={() => handleTab(index)}
          >
            <QuboIcon id={tab.id} className="qb-ds-nav__icon" />
            {tab.name}
          </button>
        ))}
      </div>
    </div>
  );
}
