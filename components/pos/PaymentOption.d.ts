import React from 'react';

/**
 * Selectable payment-channel tile. Channel sets the selected accent color.
 */
export interface PaymentOptionProps {
  /** @default "cash" */
  method?: 'cash' | 'transfer' | 'card';
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function PaymentOption(props: PaymentOptionProps): JSX.Element;
