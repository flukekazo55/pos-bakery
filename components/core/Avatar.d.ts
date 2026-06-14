import React from 'react';

/**
 * Circular identity chip — initials (deterministic tint) or image.
 */
export interface AvatarProps {
  /** Full name → initials + tint. */
  name?: string;
  /** Optional image URL. */
  src?: string | null;
  /** px diameter. @default 40 */
  size?: number;
  style?: React.CSSProperties;
}

export function Avatar(props: AvatarProps): JSX.Element;
