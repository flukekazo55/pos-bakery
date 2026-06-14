import React from 'react';
import { IconName } from '../core/Icon';

/**
 * Transient confirmation banner. Parent controls visibility & auto-dismiss.
 */
export interface ToastProps {
  /** @default "success" */
  tone?: 'success' | 'info' | 'danger' | 'brand';
  title?: React.ReactNode;
  message?: React.ReactNode;
  /** Override the tone's default icon. */
  icon?: IconName;
  onClose?: () => void;
  style?: React.CSSProperties;
}

export function Toast(props: ToastProps): JSX.Element;
