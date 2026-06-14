import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'success' | 'info' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Primary tappable action. Use `primary` for the main flow action (Pay, Add),
 * `success` for cash confirmation, `info` for transfer/QR, `danger` for void.
 *
 * @startingPoint section="Core" subtitle="Buttons in every variant & size" viewport="700x150"
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual style. @default "primary" */
  variant?: ButtonVariant;
  /** Control height. @default "md" */
  size?: ButtonSize;
  /** Stretch to container width. @default false */
  fullWidth?: boolean;
  disabled?: boolean;
  /** Show spinner, block interaction. @default false */
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

export function Button(props: ButtonProps): JSX.Element;
