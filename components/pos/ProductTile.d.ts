import React from 'react';

/**
 * Selectable pastry card for the POS menu grid. Tap to add to cart.
 *
 * @startingPoint section="POS" subtitle="Product menu tile" viewport="220x240"
 */
export interface ProductTileProps {
  /** Thai name (primary). */
  name: string;
  /** English / secondary name. */
  nameEn?: string;
  price: number;
  /** Image URL; falls back to a tinted placeholder. */
  image?: string | null;
  /** Corner ribbon, e.g. "ขายดี". */
  badge?: React.ReactNode;
  soldOut?: boolean;
  /** Count shown as a chip when already in cart. */
  qtyInCart?: number;
  onAdd?: () => void;
  /** Placeholder tint index 0–3. */
  tintIndex?: number;
  style?: React.CSSProperties;
}

export function ProductTile(props: ProductTileProps): JSX.Element;
