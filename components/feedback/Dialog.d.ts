import React from 'react';
import { ButtonVariant } from '../core/Button';

/**
 * Centered confirmation modal. Controlled via `open`.
 */
export interface DialogProps {
  open: boolean;
  title?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
  confirmLabel?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  /** @default "primary" */
  confirmVariant?: ButtonVariant;
  onConfirm?: () => void;
  tone?: 'default' | 'danger';
}

export function Dialog(props: DialogProps): JSX.Element | null;
