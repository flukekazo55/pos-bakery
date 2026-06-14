import React from 'react';

/**
 * Card — surface container with consistent radius, border and elevation.
 */
export function Card({ children, padding = 16, elevated = false, style = {}, ...rest }) {
  return (
    <div
      style={{
        background: 'var(--surface-card)', border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)', boxShadow: elevated ? 'var(--shadow-md)' : 'var(--shadow-xs)',
        padding, ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
