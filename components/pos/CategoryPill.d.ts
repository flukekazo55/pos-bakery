import React from 'react';

/**
 * Category filter chip with optional item count.
 */
export interface CategoryPillProps {
  label: React.ReactNode;
  count?: number;
  active?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function CategoryPill(props: CategoryPillProps): JSX.Element;
