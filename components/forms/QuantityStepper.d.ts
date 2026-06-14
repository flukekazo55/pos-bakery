import React from 'react';

/**
 * Minus / value / plus stepper for cart quantities. Clamps to [min,max].
 */
export interface QuantityStepperProps {
  value?: number;
  min?: number;
  max?: number;
  onChange?: (next: number) => void;
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

export function QuantityStepper(props: QuantityStepperProps): JSX.Element;
