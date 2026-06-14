import React from 'react';

/**
 * One cart row: name, unit price, quantity stepper, line total, remove.
 */
export interface CartLineProps {
  name: string;
  nameEn?: string;
  price: number;
  qty?: number;
  onQty?: (next: number) => void;
  onRemove?: () => void;
  style?: React.CSSProperties;
}

export function CartLine(props: CartLineProps): JSX.Element;
