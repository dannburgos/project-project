'use client';

import {
  Check,
  Clock,
  Heart,
  House,
  type LucideIcon,
  Pencil,
  Pizza,
  Plus,
  Search,
  ShoppingBag,
  Trash2
} from 'lucide-react';

import { SonoDsConfigurator } from '@/components/molecules/sono-ds-configurator';
import { SonoDsSheet } from '@/components/molecules/sono-ds-sheet';
import type { SonoDesignSystem } from '@/content/sonopizza-design-system.types';
import { useSonoDsChoice } from '@/hooks/use-sono-ds-choice';
import { cn } from '@/lib/utils';
import { formatPrice } from '@/utils/price.util';

// Ícono de cada pestaña de la barra de navegación, en su orden
const NAV_ICONS: readonly LucideIcon[] = [House, Pizza, ShoppingBag];

type SonoDsComponentsProps = {
  components: SonoDesignSystem['components'];
};

// Componentes de las pantallas clave de Sonopizza, armados con los
// fundamentos. Las pestañas, la barra, el contador y la personalización se
// pueden usar.
export function SonoDsComponents({ components }: SonoDsComponentsProps) {
  const {
    buttons,
    tabs,
    search,
    productCard,
    configurator,
    cartItem,
    confirmation,
    navBar
  } = components;
  const tab = useSonoDsChoice();
  const nav = useSonoDsChoice();
  // El último ítem de la barra es el carrito: lleva el número de productos
  const cartIndex = navBar.items.length - 1;

  return (
    <div className="sono-ds__grid">
      {/* Las tres piezas cortas van en una fila, cada una del alto de lo suyo */}
      <div className="sono-ds__trio">
        <SonoDsSheet title={buttons.title}>
          <div className="sono-ds__canvas">
            <div className="sono-ds-buttons">
              <button
                type="button"
                className="sono-ds-button sono-ds-button--primary"
              >
                {buttons.primary}
              </button>
              <button
                type="button"
                className="sono-ds-button sono-ds-button--secondary"
              >
                {buttons.secondary}
              </button>
              <button
                type="button"
                className="sono-ds-button sono-ds-button--text"
              >
                <Pencil aria-hidden="true" />
                {buttons.text}
              </button>
              <button
                type="button"
                className="sono-ds-button sono-ds-button--primary"
                disabled
              >
                {buttons.disabled}
              </button>
            </div>
          </div>
        </SonoDsSheet>

        <SonoDsSheet title={tabs.title}>
          <div className="sono-ds__canvas">
            {/* Pestañas y buscador en una misma fila que se parte: el buscador
              toma el espacio que dejan las pestañas */}
            <div className="sono-ds-filter">
              <div
                className="sono-ds-tabs"
                role="tablist"
                aria-label={tabs.title}
              >
                {tabs.items.map((item, index) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={tab.selected === index}
                    className={cn(
                      'sono-ds-tab',
                      tab.selected === index && 'sono-ds-tab--current'
                    )}
                    onClick={() => tab.handleSelect(index)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="sono-ds-search">
                <Search aria-hidden="true" />
                <span>{search.placeholder}</span>
              </div>
            </div>
          </div>
        </SonoDsSheet>

        <SonoDsSheet title={navBar.title}>
          <div className="sono-ds__canvas sono-ds__canvas--center">
            <div className="sono-ds-nav">
              {navBar.items.map((item, index) => {
                const Icon = NAV_ICONS[index] ?? House;
                const isCurrent = nav.selected === index;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isCurrent}
                    className={cn(
                      'sono-ds-nav__item',
                      isCurrent && 'sono-ds-nav__item--current'
                    )}
                    onClick={() => nav.handleSelect(index)}
                  >
                    <Icon aria-hidden="true" />
                    {item}
                    {index === cartIndex && (
                      <span className="sono-ds-nav__badge">
                        {navBar.cartCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </SonoDsSheet>
      </div>

      <SonoDsSheet title={productCard.title} span="full">
        <div className="sono-ds__canvas sono-ds__canvas--screen">
          <ul className="sono-ds-products">
            {productCard.items.map(product => (
              <li key={product.id} className="sono-ds-product">
                <Heart
                  aria-hidden="true"
                  className={cn(
                    'sono-ds-product__favorite',
                    product.isFavorite && 'sono-ds-product__favorite--on'
                  )}
                />
                <span className="sono-ds-product__media">
                  <img src={product.photo} alt="" />
                  <span className="sono-ds-product__tag">{product.tag}</span>
                </span>
                <div className="sono-ds-product__body">
                  <p className="sono-ds-product__name">{product.name}</p>
                  <p className="sono-ds-product__text">{product.text}</p>
                  <div className="sono-ds-product__foot">
                    <p className="sono-ds-product__price">
                      <span>{productCard.fromLabel}</span>
                      {formatPrice(product.price)}
                    </p>
                    <button
                      type="button"
                      className="sono-ds-icon-button"
                      aria-label={product.addLabel}
                    >
                      <Plus aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </SonoDsSheet>

      <SonoDsSheet title={cartItem.title}>
        <div className="sono-ds__canvas sono-ds__canvas--screen">
          <div className="sono-ds-cart-item">
            <span className="sono-ds-cart-item__thumb">
              <img src={cartItem.photo} alt="" />
            </span>
            <div className="sono-ds-cart-item__body">
              <div className="sono-ds-cart-item__head">
                <p className="sono-ds-cart-item__name">{cartItem.name}</p>
                <span className="sono-ds-cart-item__actions">
                  <button type="button" aria-label={cartItem.editLabel}>
                    <Pencil aria-hidden="true" />
                  </button>
                  <button type="button" aria-label={cartItem.removeLabel}>
                    <Trash2 aria-hidden="true" />
                  </button>
                </span>
              </div>
              <ul className="sono-ds-cart-item__chips">
                {cartItem.details.map(detail => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <p className="sono-ds-cart-item__price">
                {formatPrice(cartItem.unitPrice)}
              </p>
            </div>
          </div>
          <button type="button" className="sono-ds-cart-more">
            <Plus aria-hidden="true" />
            {cartItem.moreLabel}
          </button>
        </div>
      </SonoDsSheet>

      <SonoDsSheet title={confirmation.title}>
        <div className="sono-ds__canvas">
          <div className="sono-ds-confirm">
            <span className="sono-ds-confirm__badge">
              <Check aria-hidden="true" />
            </span>
            <p className="sono-ds-confirm__heading">{confirmation.heading}</p>
            <p className="sono-ds-confirm__text">{confirmation.text}</p>
            <span className="sono-ds-confirm__time">
              <Clock aria-hidden="true" />
              {confirmation.time}
            </span>
          </div>
        </div>
      </SonoDsSheet>

      <SonoDsSheet
        title={configurator.title}
        note={configurator.note}
        span="full"
      >
        <div className="sono-ds__canvas">
          <SonoDsConfigurator configurator={configurator} />
        </div>
      </SonoDsSheet>
    </div>
  );
}
