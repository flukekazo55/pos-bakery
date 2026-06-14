import React from 'react';

/**
 * CategoryPill — horizontal category filter chip with optional count.
 */
export function CategoryPill({ label, count, active = false, onClick, style = {} }) {
  return (
    <button
      type="button" onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, height: 40, padding: '0 16px',
        borderRadius: 'var(--radius-pill)', cursor: 'pointer', whiteSpace: 'nowrap',
        font: 'var(--weight-medium) 14px/1 var(--font-sans)',
        background: active ? 'var(--brand)' : 'var(--surface-card)',
        color: active ? '#fff' : 'var(--text-secondary)',
        border: `1px solid ${active ? 'transparent' : 'var(--border-default)'}`,
        boxShadow: active ? 'var(--shadow-sm)' : 'none',
        transition: 'background var(--dur-fast), color var(--dur-fast)',
        WebkitTapHighlightColor: 'transparent', ...style,
      }}
    >
      {label}
      {count != null && (
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600,
          color: active ? 'rgba(255,255,255,0.85)' : 'var(--text-tertiary)',
        }}>{count}</span>
      )}
    </button>
  );
}
