'use client';

import { ArrowUpRight, Check, Download } from 'lucide-react';
import { useState } from 'react';

import { WorkCaseCover } from '@/components/atoms/work-hero';
import type { WorkCanvasCopy, WorkCase } from '@/content/work-canvas.types';
import { cn } from '@/lib/utils';

type WorkPagePanelProps = {
  copy: WorkCanvasCopy;
  cases: readonly WorkCase[];
  onSelect: (index: number) => void;
  onCopy: (hex: string) => void;
};

// Lo que muestra el panel derecho sin nada seleccionado, como Figma cuando
// no hay selección: la página (nombre del archivo y su fondo), el caso
// destacado, las variables del archivo, los estilos locales (colores y
// tipografías del sitio) y, si ya hay hoja de vida, la opción de exportarla.
export function WorkPagePanel({
  copy,
  cases,
  onSelect,
  onCopy
}: WorkPagePanelProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const file = copy.file;
  const featuredIndex = cases.findIndex(entry => entry.isFeatured);
  const featured = cases[featuredIndex];
  const hasCv = Boolean(file.cv.href) && file.cv.href !== '#';

  const handleCopy = (hex: string) => {
    onCopy(hex);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1300);
  };

  return (
    <div className="wk-page">
      <section className="wk-page__section">
        <h3 className="wk-page__title">{file.pageTitle}</h3>
        <p className="wk-page__file">{file.fileName}</p>
        <p className="wk-page__about">{file.about}</p>
        <div className="wk-page__fill">
          <span className="wk-page__label">{file.background}</span>
          <span className="wk-page__field">
            <i className="wk-page__chip wk-page__chip--canvas" />
            {file.backgroundHex}
            <em>100%</em>
          </span>
        </div>
      </section>

      {featured && (
        <section className="wk-page__section">
          <h3 className="wk-page__title">{file.featuredTitle}</h3>
          <button
            type="button"
            className="wk-page__featured"
            onClick={() => onSelect(featuredIndex)}
          >
            <span
              className={cn(
                'wk-page__cover',
                featured.kind === 'app' && 'wk-page__cover--phone'
              )}
            >
              <WorkCaseCover item={featured} />
            </span>
            <span className="wk-page__featured-meta">
              <small>{featured.category}</small>
              <b>{featured.name}</b>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </button>
        </section>
      )}

      <section className="wk-page__section">
        <h3 className="wk-page__title">{file.variablesTitle}</h3>
        <dl className="wk-page__vars">
          {copy.panel.stats.map(stat => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wk-page__section">
        <h3 className="wk-page__title">{file.stylesTitle}</h3>
        <p className="wk-page__label">{file.colorsLabel}</p>
        <ul className="wk-page__styles">
          {file.colors.map(swatch => (
            <li key={swatch.hex}>
              <button
                type="button"
                className={cn(
                  'wk-page__style',
                  copiedHex === swatch.hex && 'wk-page__style--copied'
                )}
                onClick={() => handleCopy(swatch.hex)}
              >
                <i
                  className="wk-page__chip"
                  style={{ background: swatch.hex }}
                />
                {swatch.name}
                <em>
                  {copiedHex === swatch.hex ? (
                    <Check aria-hidden="true" />
                  ) : (
                    swatch.hex
                  )}
                </em>
              </button>
            </li>
          ))}
        </ul>
        <p className="wk-page__label">{file.textLabel}</p>
        <ul className="wk-page__styles">
          {file.fonts.map(font => (
            <li key={font.name} className="wk-page__style">
              <span
                className={cn(
                  'wk-page__ag',
                  font.family === 'serif' && 'wk-page__ag--serif'
                )}
              >
                Ag
              </span>
              {font.name}
              <em>{font.use}</em>
            </li>
          ))}
        </ul>
      </section>

      {hasCv && (
        <section className="wk-page__section">
          <h3 className="wk-page__title">{file.exportTitle}</h3>
          <a
            className="wk-page__export"
            href={file.cv.href}
            target="_blank"
            rel="noreferrer"
          >
            <Download aria-hidden="true" />
            {file.cv.label}
          </a>
        </section>
      )}
    </div>
  );
}
