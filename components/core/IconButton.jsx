import React from 'react';
import { Icon } from './Icon.jsx';

/**
 * IconButton — square tappable control wrapping a single Icon.
 * Variants: ghost (default), soft, solid, outline. Honors 44px tap target at md.
 */
export function IconButton({
  name, label, variant = 'ghost', size = 'md', tone = 'neutral',
  disabled = false, onClick, style = {}, children, ...rest
}) {
  const sizes = { sm: 34, md: 44, lg: 52 };
  const iconSizes = { sm: 18, md: 22, lg: 26 };
  const dim = sizes[size] || sizes.md;
  const palette = {
    neutral: { fg: 'var(--text-secondary)', soft: 'var(--neutral-100)', solid: 'var(--neutral-800)' },
    brand: { fg: 'var(--brand)', soft: 'var(--brand-subtle)', solid: 'var(--brand)' },
    danger: { fg: 'var(--danger)', soft: 'var(--danger-subtle)', solid: 'var(--danger)' },
  }[tone] || { fg: 'var(--text-secondary)', soft: 'var(--neutral-100)', solid: 'var(--neutral-800)' };

  const variants = {
    ghost: { background: 'transparent', color: palette.fg, border: '1px solid transparent' },
    soft: { background: palette.soft, color: palette.fg, border: '1px solid transparent' },
    outline: { background: 'var(--surface-card)', color: palette.fg, border: '1px solid var(--border-strong)' },
    solid: { background: palette.solid, color: '#fff', border: '1px solid transparent' },
  };
  const v = variants[variant] || variants.ghost;

  return (
    <button
      type="button" aria-label={label} disabled={disabled} onClick={onClick}
      style={{
        width: dim, height: dim, display: 'inline-flex', alignItems: 'center',
        justifyContent: 'center', borderRadius: 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1,
        transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-fast)',
        WebkitTapHighlightColor: 'transparent', ...v, ...style,
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.92)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      {...rest}
    >
      {children || <Icon name={name} size={iconSizes[size]} />}
    </button>
  );
}
