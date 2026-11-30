'use client';

import { ArrowLeft, Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { siteContent } from '@/content/site';
import { useNotFoundScene } from '@/hooks/use-not-found-scene';
import { cn } from '@/lib/utils';

const CHAT_TIMES = siteContent.notFound.chat.map(message => message.at);

// Punta de flecha de los cursores, igual a la de /work
const ARROW = 'M1 1 L14 7 L8 8.5 L6 15 Z';

// 404 con el lenguaje del archivo de /work: en el lienzo de puntos hay un
// frame seleccionado (borde, manijas y «0 × 0») pero vacío. Ana y Leo llegan
// a preguntarse qué pasó; abajo, el prompt intenta generar la dirección que se
// pidió, falla y sugiere las páginas que sí existen.
export function NotFoundCanvas() {
  const copy = siteContent.notFound;
  const { prompt, typed, isFailed, shown, cursorRef } = useNotFoundScene({
    promptVerb: copy.promptVerb,
    chatTimes: CHAT_TIMES
  });
  const verbLength = copy.promptVerb.length + 1;

  return (
    <div className="nf" data-surface="light">
      <div className="nf__stage">
        <div className="nf__frame-wrap">
          <p className="nf__label">
            <span aria-hidden="true">⌗</span> {copy.frameName}
          </p>
          <div className="nf__frame" aria-hidden="true">
            <span className="nf__layer">
              <span className="nf__layer-tag">{copy.layerLabel}</span>
              <span className="nf__code">{copy.code}</span>
            </span>
            <i className="nf__handle nf__handle--a" />
            <i className="nf__handle nf__handle--b" />
            <i className="nf__handle nf__handle--c" />
            <i className="nf__handle nf__handle--d" />
            <span className="nf__dims">{copy.dims}</span>
          </div>

          {copy.chat.map((message, index) => (
            <div
              key={message.name}
              className={cn(
                'nf__peer',
                index === 0 ? 'nf__peer--ana' : 'nf__peer--leo',
                shown > index && 'nf__peer--on'
              )}
              style={{ '--cc': message.color } as CSSProperties}
              aria-hidden="true"
            >
              <svg viewBox="0 0 16 16">
                <path d={ARROW} />
              </svg>
              <span className="nf__bubble">{message.text}</span>
            </div>
          ))}
        </div>

        <h1 className="nf__title">{copy.title}</h1>
        <p className="nf__text">{copy.text}</p>
        <div className="nf__actions">
          <Link
            href={copy.back.href}
            className="nf__button nf__button--primary"
          >
            <ArrowLeft aria-hidden="true" />
            {copy.back.label}
          </Link>
          <Link href={copy.home.href} className="nf__button">
            {copy.home.label}
          </Link>
        </div>
      </div>

      <div className={cn('nf__prompt', isFailed && 'nf__prompt--failed')}>
        <div className="nf__prompt-bar">
          <Sparkles className="nf__spark" aria-hidden="true" />
          <p className="nf__prompt-text" aria-live="polite">
            {prompt.slice(0, Math.min(typed, verbLength))}
            {typed > verbLength && (
              <mark>{prompt.slice(verbLength, typed)}</mark>
            )}
            {!isFailed && <span className="nf__caret" />}
          </p>
          {isFailed && <span className="nf__error">{copy.promptError}</span>}
        </div>
        {isFailed && (
          <nav className="nf__suggestions" aria-label={copy.suggestionsLabel}>
            <span>{copy.suggestionsLabel}</span>
            {copy.suggestions.map(suggestion => (
              <Link key={suggestion.href} href={suggestion.href}>
                {suggestion.label}
              </Link>
            ))}
          </nav>
        )}
      </div>

      <div ref={cursorRef} className="nf__cursor" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d={ARROW} />
        </svg>
        <span>{copy.you}</span>
      </div>
    </div>
  );
}
