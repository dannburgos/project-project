'use client';

import type { CSSProperties } from 'react';

import type { QuboSwatch } from '@/content/qubo-story.types';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { cn } from '@/lib/utils';

type QuboDsSwatchProps = {
  swatch: QuboSwatch;
  index: number;
  copyLabel: string;
  copiedLabel: string;
};

// Muestra de color: al tocarla copia su código y lo confirma
export function QuboDsSwatch({
  swatch,
  index,
  copyLabel,
  copiedLabel
}: QuboDsSwatchProps) {
  const { hasCopied, handleCopy } = useCopyToClipboard();

  return (
    <li className="qb-ds-color" style={{ '--i': index } as CSSProperties}>
      <button
        type="button"
        className="qb-ds-color__button"
        aria-label={copyLabel.replace('{name}', swatch.name)}
        onClick={() => handleCopy(swatch.hex)}
      >
        <span
          className="qb-ds-color__dot"
          style={{ backgroundColor: swatch.hex }}
          aria-hidden="true"
        >
          <span
            className={cn(
              'qb-ds-color__copied',
              hasCopied && 'qb-ds-color__copied--visible'
            )}
          >
            {copiedLabel}
          </span>
        </span>
        <span className="qb-ds-color__text">
          <span className="qb-ds-color__name">{swatch.name}</span>
          <span className="qb-ds-color__hex">{swatch.hex}</span>
          <span className="qb-ds-color__use">{swatch.use}</span>
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {hasCopied ? copiedLabel : ''}
      </span>
    </li>
  );
}
