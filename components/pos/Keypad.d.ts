import React from 'react';

/**
 * Numeric keypad for cash tendered. Stateless — parent owns the value string.
 */
export interface KeypadProps {
  /** Digit pressed ('0'–'9' or '00'). */
  onPress?: (digit: string) => void;
  onBackspace?: () => void;
  onClear?: () => void;
  /** Quick-cash preset amounts. @default [100,500,1000] */
  quickCash?: number[];
  /** If provided, renders the quick-cash row. */
  onQuick?: (amount: number) => void;
  style?: React.CSSProperties;
}

export function Keypad(props: KeypadProps): JSX.Element;
