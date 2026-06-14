import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * QuantityStepper — minus / value / plus control for cart line quantities.
 * Clamps to [min, max]. Tap targets sized for touch.
 */
export function QuantityStepper({
  value = 1, min = 0, max = 99, onChange, size = 'md', style = {},
}) {
  const dims = { sm: { btn: 30, h: 30, w: 34, fs: 14 }, md: { btn: 38, h: 38, w: 42, fs: 16 }, lg: { btn: 46, h: 46, w: 52, fs: 18 } };
  const d = dims[size] || dims.md;
  const set = (n) => onChange && onChange(Math.max(min, Math.min(max, n)));
  const btn = (dir, icon, disabled) => (
    <button
      type="button" aria-label={dir} disabled={disabled}
      onClick={() => set(value + (dir === 'inc' ? 1 : -1))}
      style={{
        width: d.btn, height: d.h, display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: 'none', background: 'transparent', cursor: disabled ? 'not-allowed' : 'pointer',
        color: disabled ? 'var(--text-disabled)' : 'var(--text-primary)',
        borderRadius: 'var(--radius-sm)', transition: 'background var(--dur-fast)',
        WebkitTapHighlightColor: 'transparent',
      }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.background = 'var(--surface-sunken)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
    >
      <Icon name={icon} size={d.fs + 2} />
    </button>
  );
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', background: 'var(--surface-card)',
      border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)',
      padding: 2, ...style,
    }}>
      {btn('dec', 'minus', value <= min)}
      <span style={{
        minWidth: d.w, textAlign: 'center', fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums', fontSize: d.fs, fontWeight: 600, color: 'var(--text-primary)',
      }}>{value}</span>
      {btn('inc', 'plus', value >= max)}
    </div>
  );
}
