'use client';

import Image from 'next/image';
import { Outfit as outfitFont } from 'next/font/google';

import { PetFillText } from '@/components/atoms/pet-fill-text';
import { PetFlower } from '@/components/atoms/pet-flower';
import { PetLetters } from '@/components/atoms/pet-letters';
import { PetPlaceholder } from '@/components/atoms/pet-placeholder';
import { PetChapterHead } from '@/components/molecules/pet-chapter-head';
import { PetJourneyCurve } from '@/components/molecules/pet-journey-curve';
import { PetFlowChart } from '@/components/molecules/pet-flow-chart';
import { PetFlowShow } from '@/components/molecules/pet-flow-show';
import { PetFlowSteps } from '@/components/molecules/pet-flow-steps';
import { PetModuleTitle } from '@/components/molecules/pet-module-title';
import { PetSideNav } from '@/components/molecules/pet-side-nav';
import { PetWireframes } from '@/components/molecules/pet-wireframes';
import { PetDesignSystem } from '@/components/organisms/pet-design-system';
import type { PetrideStory as PetrideStoryContent } from '@/content/petride-story.types';
import { usePetrideStory } from '@/hooks/use-petride-story';
import { cn } from '@/lib/utils';

// Cada celular del módulo Flow carga una pantalla real del prototipo
const FLOW_SCREEN_SRC = '/prototypes/petride/screens';

// Outfit, geométrica y gruesa en los títulos (referencia: fineacts.co)
const outfit = outfitFont({
  variable: '--font-pet',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800']
});

type PetrideStoryProps = {
  story: PetrideStoryContent;
};

// Caso de PetRide (app de transporte para viajar con mascotas). Scroll libre
// sobre fondo noche con la marca en acentos: índigo, lima, periwinkle y
// cloud. Seis capítulos con submenú lateral de punticos.
export function PetrideStory({ story }: PetrideStoryProps) {
  const ref = usePetrideStory<HTMLDivElement>();
  const { intro, research, user, architecture, design } = story;

  return (
    <div
      ref={ref}
      className={cn('pet-story', outfit.variable)}
      data-case-story
      data-surface="dark"
    >
      <PetSideNav
        sections={story.sections}
        label={story.labels.nav}
        openLabel={story.labels.navOpen}
      />
      <div className="pet-curtain" data-pet-curtain aria-hidden="true">
        <span className="pet-curtain__mask">
          <span className="pet-curtain__label" data-pet-curtain-label />
        </span>
      </div>

      {/* 01 · Introducción */}
      <section
        className="pet-chapter"
        id="petride-0"
        data-pet-chapter="0"
        aria-labelledby="petride-title"
      >
        <div className="pet-intro">
          <div className="pet-hero">
            <h1
              id="petride-title"
              className="pet-hero__title"
              tabIndex={-1}
              data-pet-focus
            >
              <PetLetters text={intro.wordmark} trigger="load" />
            </h1>
            <Image
              src={intro.logo.src}
              alt={intro.logo.alt}
              width={193}
              height={224}
              priority
              unoptimized
              className="pet-hero__logo"
            />
            <p className="pet-hero__tagline" data-pet-rise>
              {intro.tagline}
            </p>
          </div>

          <div className="pet-cover" data-pet-expand>
            <Image
              src={intro.cover.src}
              alt={intro.cover.alt}
              width={1672}
              height={941}
              priority
              unoptimized
              className="pet-cover__media pet-cover__photo"
            />
          </div>
        </div>

        <div className="pet-process">
          <PetModuleTitle text={intro.processTitle} as="h2" />
          {/* Seis bloques del mismo tamaño, con las formas de la marca. Se leen de
              izquierda a derecha y de arriba abajo. Al llegar suben un poco y
              aparecen, uno tras otro */}
          <ol className="pet-process__bento" data-pet-rise>
            {intro.process.map((stage, index) => (
              <li
                key={stage.title}
                className={cn(
                  'pet-process__tile',
                  `pet-process__tile--${index}`
                )}
                data-pet-rise-item
              >
                <h3 className="pet-process__stage-title">{stage.title}</h3>
                <p className="pet-process__stage-text">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 · Investigación */}
      <section
        className="pet-chapter"
        id="petride-1"
        data-pet-chapter="1"
        aria-label={story.sections[1]}
      >
        <PetChapterHead head={research.head} />

        <div className="pet-problem">
          <PetFillText text={research.problem} className="pet-problem__text" />
          <div className="pet-problem__cards">
            {[research.opportunity, research.method].map((card, index) => (
              <article
                key={card.title}
                className={cn(
                  'pet-card',
                  index === 0 ? 'pet-card--lime' : 'pet-card--outline'
                )}
                data-pet-rise
              >
                <h3 className="pet-card__title">{card.title}</h3>
                <p className="pet-card__text">{card.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="pet-module">
          <PetModuleTitle text={research.benchmarkTitle} />
          <div
            className="pet-bench"
            role="region"
            aria-label={research.benchmarkTitle}
            tabIndex={0}
            data-pet-after-title
          >
            <table className="pet-bench__table">
              <caption className="sr-only">{research.benchmarkTitle}</caption>
              <thead>
                <tr>
                  <th scope="col" className="pet-bench__corner">
                    {research.benchmarkFeatureLabel}
                  </th>
                  {research.competitors.map((competitor, index) => {
                    const logo = research.competitorLogos[index];
                    return (
                      <th
                        key={competitor}
                        scope="col"
                        className="pet-bench__brand"
                      >
                        <span
                          className={cn(
                            'pet-bench__logo',
                            `pet-bench__logo--${logo.tone}`
                          )}
                        >
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            width={192}
                            height={144}
                            className="pet-bench__logo-img"
                          />
                        </span>
                        {competitor}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {research.benchmark.map(row => (
                  <tr key={row.feature} className="pet-bench__row">
                    <th scope="row" className="pet-bench__feature">
                      {row.feature}
                    </th>
                    {row.cells.map((cell, index) => (
                      <td
                        key={research.competitors[index]}
                        className="pet-bench__cell"
                      >
                        <span
                          className={cn(
                            'pet-bench__badge',
                            `pet-bench__badge--${cell.state}`
                          )}
                        >
                          {research.benchmarkStates[cell.state]}
                        </span>
                        <span className="pet-bench__note">{cell.note}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Celular: en vez de la tabla, un criterio por desplegable. El
              primero llega abierto y al abrir otro, el anterior se cierra */}
          <div className="pet-benchlist" data-pet-after-title>
            {research.benchmark.map((row, rowIndex) => (
              <details
                key={row.feature}
                name="petride-benchmark"
                open={rowIndex === 0}
                data-expanded={rowIndex === 0}
                className="pet-benchlist__item"
              >
                <summary className="pet-benchlist__summary">
                  {row.shortFeature}
                </summary>
                <ul className="pet-benchlist__cells">
                  {row.cells.map((cell, index) => {
                    const logo = research.competitorLogos[index];
                    return (
                      <li
                        key={research.competitors[index]}
                        className="pet-benchlist__cell"
                      >
                        <span
                          className={cn(
                            'pet-bench__logo',
                            `pet-bench__logo--${logo.tone}`
                          )}
                        >
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            width={192}
                            height={144}
                            className="pet-bench__logo-img"
                          />
                        </span>
                        <span className="pet-benchlist__body">
                          <span
                            className={cn(
                              'pet-bench__badge',
                              `pet-bench__badge--${cell.state}`
                            )}
                          >
                            {research.benchmarkStates[cell.state]}
                          </span>
                          <span className="pet-bench__note">{cell.note}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </details>
            ))}
          </div>
        </div>

        <div className="pet-module">
          <PetModuleTitle text={research.findingsTitle} />
          {/* Collage de hallazgos (referencia: Quantitative Research): los
              hallazgos en formas de colores, fotos de mascotas, soles que
              giran y la flor de la marca en una píldora alta */}
          <ul className="pet-collage" data-pet-shapes>
            {research.findings.map((finding, index) => (
              <li
                key={finding}
                className={cn(
                  'pet-collage__item',
                  `pet-collage__item--finding-${index}`
                )}
                data-pet-shape
              >
                <span className="pet-collage__full">{finding}</span>
                <span className="pet-collage__short">
                  {research.shortFindings[index]}
                </span>
              </li>
            ))}
            {research.findingsPhotos.map((photo, index) => (
              <li
                key={photo.label}
                className={cn(
                  'pet-collage__photo',
                  `pet-collage__photo--${index}`
                )}
                data-pet-shape
              >
                {photo.image ? (
                  <Image
                    src={photo.image.src}
                    alt={photo.image.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    quality={92}
                    className="pet-collage__img"
                  />
                ) : (
                  <PetPlaceholder
                    label={photo.label}
                    className="pet-collage__media"
                  />
                )}
              </li>
            ))}
            <li
              className="pet-collage__item pet-collage__item--opportunity"
              data-pet-shape
            >
              <span className="pet-collage__number">
                {research.opportunity.title}
              </span>
              <span className="pet-collage__full">
                {research.findingsOpportunity}
              </span>
              <span className="pet-collage__short">
                {research.shortFindingsOpportunity}
              </span>
            </li>
            <li
              className="pet-collage__photo pet-collage__photo--portrait"
              data-pet-shape
            >
              <Image
                src={research.findingsPortrait.src}
                alt={research.findingsPortrait.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                quality={92}
                className="pet-collage__img"
              />
            </li>
          </ul>
        </div>
      </section>

      {/* 03 · Usuario */}
      <section
        className="pet-chapter"
        id="petride-2"
        data-pet-chapter="2"
        aria-label={story.sections[2]}
      >
        <PetChapterHead head={user.head} />

        <div className="pet-persona">
          <div className="pet-persona__photo" data-pet-reveal>
            <Image
              src={user.personaPhoto.src}
              alt={user.personaPhoto.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              quality={92}
              className="pet-persona__media"
            />
          </div>
          <div className="pet-persona__body">
            <h3 className="pet-persona__name">
              <PetLetters text={user.personaName} />
            </h3>
            <ul className="pet-persona__tags" data-pet-pop-group>
              {user.personaTags.map(tag => (
                <li
                  key={tag}
                  className="pet-chip pet-chip--outline"
                  data-pet-pop
                >
                  {tag}
                </li>
              ))}
            </ul>
            <p className="pet-persona__bio" data-pet-rise>
              {user.personaBio}
            </p>
            <div className="pet-persona__blocks">
              {user.personaBlocks.map(block => (
                <div
                  key={block.title}
                  className="pet-persona__block"
                  data-pet-rise
                >
                  <h4 className="pet-persona__block-title">{block.title}</h4>
                  <ul className="pet-list">
                    {block.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pet-module">
          <PetModuleTitle text={user.empathyTitle} />
          <div className="pet-empathy" data-pet-lines>
            <span
              className="pet-empathy__line pet-empathy__line--a"
              aria-hidden="true"
              data-pet-line
            >
              <span className="pet-empathy__fill" data-pet-line-fill />
            </span>
            <span
              className="pet-empathy__line pet-empathy__line--b"
              aria-hidden="true"
              data-pet-line
            >
              <span className="pet-empathy__fill" data-pet-line-fill />
            </span>
            <div className="pet-empathy__center" data-pet-grow>
              <span className="pet-empathy__spin" data-pet-spin="45">
                <PetFlower />
              </span>
            </div>
            {user.empathy.map((block, index) => (
              <div
                key={block.title}
                className={cn(
                  'pet-empathy__block',
                  `pet-empathy__block--${index}`
                )}
                data-pet-rise
              >
                <h4 className="pet-empathy__title">{block.title}</h4>
                <ul className="pet-empathy__items">
                  {block.items.map((item, itemIndex) => (
                    <li key={item}>
                      <span className="pet-empathy__full">{item}</span>
                      <span className="pet-empathy__short">
                        {block.shortItems[itemIndex]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pet-journey">
          <div className="pet-journey__head">
            <PetModuleTitle text={user.journeyTitle} />
          </div>
          <PetJourneyCurve
            stages={user.journey}
            opportunityLabel={user.journeyLabels.opportunity}
          />
        </div>
      </section>

      {/* 04 · Arquitectura */}
      <section
        className="pet-chapter"
        id="petride-3"
        data-pet-chapter="3"
        aria-label={story.sections[3]}
      >
        <PetChapterHead head={architecture.head} />

        <div className="pet-module">
          <PetModuleTitle text={architecture.proposalTitle} />
          <div className="pet-proposal">
            <PetFillText
              text={architecture.proposal}
              className="pet-proposal__text"
            />
            <h4 className="pet-module__subtitle" data-pet-rise>
              {architecture.mvpTitle}
            </h4>
            <ol className="pet-proposal__cards">
              {architecture.mvp.map((item, index) => (
                <li
                  key={item.title}
                  className="pet-card pet-card--outline"
                  data-pet-rise
                >
                  <span className="pet-proposal__step">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h5 className="pet-card__title">{item.title}</h5>
                  <p className="pet-card__text">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="pet-module">
          <PetModuleTitle text={architecture.siteMapTitle} />
          <div className="pet-sitemap" data-pet-diagram>
            <div className="pet-sitemap__root">
              <span className="pet-sitemap__brand">
                {architecture.siteMapCenter}
              </span>
              <span className="pet-sitemap__stem">
                <PetFlower />
              </span>
            </div>
            <div className="pet-sitemap__branches">
              {architecture.siteMap.map(group => (
                <div
                  key={group.name}
                  className="pet-sitemap__group"
                  data-pet-diagram-step
                >
                  <h4 className="pet-sitemap__node">{group.name}</h4>
                  <ul className="pet-sitemap__screens">
                    {group.screens.map(screen => (
                      <li key={screen} className="pet-sitemap__screen">
                        {screen}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pet-module">
          <PetModuleTitle text={architecture.flowsTitle} />
          <p className="pet-module__lead" data-pet-rise>
            {architecture.flowsLead}
          </p>
          <PetFlowChart
            flows={architecture.flows}
            hint={architecture.flowsHint}
            yesLabel={architecture.flowYes}
            noLabel={architecture.flowNo}
          />
          <PetFlowSteps
            flows={architecture.flows}
            switchLabel={architecture.flowsSwitchLabel}
            yesLabel={architecture.flowYes}
            noLabel={architecture.flowNo}
          />
        </div>

        <div className="pet-module">
          <PetModuleTitle text={architecture.wireframesTitle} />
          <p className="pet-module__lead" data-pet-rise>
            {architecture.wireframesLead}
          </p>
          <PetWireframes wireframes={architecture.wireframes} />
        </div>
      </section>

      {/* 05 · Sistema de diseño y 06 · Prototipo: comparten el fondo de la
          ejecución, pero cada uno es un capítulo del submenú */}
      <section className="pet-chapter pet-chapter--execution">
        <span className="pet-seam" data-pet-seam aria-hidden="true">
          <span className="pet-seam__glow" />
          <span className="pet-seam__veil" />
        </span>

        <div
          className="pet-part"
          id="petride-4"
          data-pet-chapter="4"
          role="group"
          aria-label={story.sections[4]}
        >
          <PetDesignSystem system={design.system} />
        </div>

        <div
          className="pet-part"
          id="petride-5"
          data-pet-chapter="5"
          role="group"
          aria-label={story.sections[5]}
        >
          {design.flowShows.map(flow => (
            <PetFlowShow
              key={flow.title}
              flow={flow}
              screenSrc={FLOW_SCREEN_SRC}
              labels={design.flowShowLabels}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
