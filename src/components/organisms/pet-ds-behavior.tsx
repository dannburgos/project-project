'use client';

import { LoaderCircle, PawPrint, Wifi } from 'lucide-react';

import { PetDsLiveFeedback } from '@/components/molecules/pet-ds-live-feedback';
import { PetDsMotion } from '@/components/molecules/pet-ds-motion';
import { PetDsSheet } from '@/components/molecules/pet-ds-sheet';
import type { PetDesignSystem } from '@/content/pet-design-system.types';

type PetDsBehaviorProps = {
  behavior: PetDesignSystem['behavior'];
};

// Cómo responde la app: motion, avisos y estados de pantalla
export function PetDsBehavior({ behavior }: PetDsBehaviorProps) {
  const { motion, feedback, screens } = behavior;

  return (
    <div className="pet-ds__grid">
      <PetDsMotion motion={motion} />

      <PetDsSheet isSample title={feedback.title} note={feedback.note} isWide>
        <PetDsLiveFeedback feedback={feedback} />
      </PetDsSheet>

      <PetDsSheet isSample title={screens.title} isWide>
        <div className="pet-ds__screens">
          <div className="pet-ds__screen">
            <span className="pet-ds__screen-icon">
              <PawPrint aria-hidden="true" />
            </span>
            <span className="pet-ds__card-title">{screens.empty.title}</span>
            <span className="pet-ds__card-text">{screens.empty.text}</span>
            <span className="pet-ds__button pet-ds__button--primary">
              {screens.empty.action}
            </span>
          </div>
          <div className="pet-ds__screen">
            <span className="pet-ds__screen-icon pet-ds__screen-icon--pulse">
              <LoaderCircle className="pet-ds__spinner" aria-hidden="true" />
            </span>
            <span className="pet-ds__card-title">{screens.loading.title}</span>
            <span className="pet-ds__card-text">{screens.loading.text}</span>
          </div>
          <div className="pet-ds__screen">
            <span className="pet-ds__screen-icon pet-ds__screen-icon--error">
              <Wifi aria-hidden="true" />
            </span>
            <span className="pet-ds__card-title">{screens.error.title}</span>
            <span className="pet-ds__card-text">{screens.error.text}</span>
            <span className="pet-ds__button pet-ds__button--secondary">
              {screens.error.action}
            </span>
          </div>
        </div>
      </PetDsSheet>
    </div>
  );
}
