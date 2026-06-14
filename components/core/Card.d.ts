import React from 'react';

/**
 * Surface container — radius, hairline border, soft elevation.
 */
export interface CardProps {
  children?: React.ReactNode;
  /** Inner padding (px or CSS). @default 16 */
  padding?: number | string;
  /** Use medium shadow instead of xs. @default false */
  elevated?: boolean;
  style?: React.CSSProperties;
}

export function Card(props: CardProps): JSX.Element;
