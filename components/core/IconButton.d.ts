import React from 'react';
import { IconName } from './Icon';

/**
 * Square icon-only button. Wraps one Icon; honors 44px tap target at md.
 */
export interface IconButtonProps {
  /** Icon name (omit if passing children). */
  name?: IconName;
  /** Accessible label (required for a11y). */
  label?: string;
  /** @default "ghost" */
  variant?: 'ghost' | 'soft' | 'outline' | 'solid';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** @default "neutral" */
  tone?: 'neutral' | 'brand' | 'danger';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function IconButton(props: IconButtonProps): JSX.Element;
