import React from 'react';

/**
 * Button — primary action control for POS-Bakery.
 * Variants: primary (raspberry), secondary (outline), ghost, success (cash),
 * info (transfer/QR), danger (void). Sizes sm / md / lg. Full-width optional.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  iconLeft = null,
  iconRight = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { height: 36, padding: '0 14px', fontSize: 13, radius: 'var(--radius-sm)', gap: 6 },
    md: { height: 44, padding: '0 20px', fontSize: 15, radius: 'var(--radius-md)', gap: 8 },
    lg: { height: 54, padding: '0 28px', fontSize: 17, radius: 'var(--radius-md)', gap: 10 },
  };
  const variants = {
    primary: { background: 'var(--brand)', color: 'var(--text-on-brand)', border: '1px solid transparent', shadow: 'var(--shadow-sm)' },
    secondary: { background: 'var(--surface-card)', color: 'var(--text-primary)', border: '1px solid var(--border-strong)', shadow: 'var(--shadow-xs)' },
    ghost: { background: 'transparent', color: 'var(--text-primary)', border: '1px solid transparent', shadow: 'none' },
    success: { background: 'var(--success)', color: '#fff', border: '1px solid transparent', shadow: 'var(--shadow-sm)' },
    info: { background: 'var(--info)', color: '#fff', border: '1px solid transparent', shadow: 'var(--shadow-sm)' },
    danger: { background: 'var(--danger-subtle)', color: 'var(--danger-hover)', border: '1px solid transparent', shadow: 'none' },
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: s.gap, height: s.height, padding: s.padding, width: fullWidth ? '100%' : 'auto',
        font: `var(--weight-semibold) ${s.fontSize}px/1 var(--font-sans)`,
        color: v.color, background: v.background, border: v.border,
        borderRadius: s.radius, boxShadow: v.shadow,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-fast), filter var(--dur-fast)',
        whiteSpace: 'nowrap', userSelect: 'none', WebkitTapHighlightColor: 'transparent',
        ...style,
      }}
      onMouseDown={(e) => { if (!disabled && !loading) e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      {...rest}
    >
      {loading ? <Spinner /> : iconLeft}
      {children}
      {!loading && iconRight}
    </button>
  );
}

function Spinner() {
  return (
    <span
      style={{
        width: 15, height: 15, borderRadius: '50%',
        border: '2px solid currentColor', borderTopColor: 'transparent',
        display: 'inline-block', animation: 'pb-spin 0.6s linear infinite',
      }}
    >
      <style>{'@keyframes pb-spin{to{transform:rotate(360deg)}}'}</style>
    </span>
  );
}
