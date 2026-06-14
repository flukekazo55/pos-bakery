import React from 'react';

export type IconName =
  | 'plus' | 'minus' | 'x' | 'check' | 'check-circle' | 'search' | 'trash'
  | 'printer' | 'cash' | 'qr' | 'card' | 'wallet' | 'user' | 'settings'
  | 'clock' | 'chevron-left' | 'chevron-right' | 'chevron-down' | 'arrow-left'
  | 'bag' | 'tag' | 'home' | 'grid' | 'menu' | 'percent' | 'receipt'
  | 'sun' | 'moon' | 'croissant' | 'dot-grid' | 'chart' | 'edit' | 'filter';

/**
 * In-house minimal line-icon set (24px grid, 1.75 stroke). Inherits color via
 * currentColor. Pass `name` and optional `size` / `strokeWidth`.
 */
export interface IconProps {
  name: IconName;
  /** px square. @default 22 */
  size?: number;
  /** @default 1.75 */
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export function Icon(props: IconProps): JSX.Element;
export const ICON_NAMES: IconName[];
