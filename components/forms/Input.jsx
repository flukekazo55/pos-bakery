import React from 'react';

/**
 * Input — text field with optional label, prefix/suffix adornments and sizes.
 */
export function Input({
  label, value, onChange, placeholder, type = 'text',
  prefix = null, suffix = null, size = 'md', invalid = false,
  disabled = false, id, style = {}, inputStyle = {}, ...rest
}) {
  const sizes = { sm: { h: 38, fs: 14, px: 12 }, md: { h: 46, fs: 15, px: 14 }, lg: { h: 54, fs: 17, px: 16 } };
  const s = sizes[size] || sizes.md;
  const [focus, setFocus] = React.useState(false);
  return (
    <label htmlFor={id} style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && <span style={{ font: 'var(--font-label)', color: 'var(--text-secondary)' }}>{label}</span>}
      <span style={{
        display: 'flex', alignItems: 'center', gap: 8, height: s.h, padding: `0 ${s.px}px`,
        background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
        border: `1px solid ${invalid ? 'var(--danger)' : focus ? 'var(--border-focus)' : 'var(--border-default)'}`,
        borderRadius: 'var(--radius-md)',
        boxShadow: focus ? 'var(--ring)' : 'none',
        transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
      }}>
        {prefix && <span style={{ color: 'var(--text-tertiary)', display: 'flex' }}>{prefix}</span>}
        <input
          id={id} type={type} value={value} onChange={onChange} placeholder={placeholder}
          disabled={disabled} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent',
            font: `var(--weight-regular) ${s.fs}px/1.2 var(--font-sans)`, color: 'var(--text-primary)',
            ...inputStyle,
          }}
          {...rest}
        />
        {suffix && <span style={{ color: 'var(--text-tertiary)', display: 'flex' }}>{suffix}</span>}
      </span>
    </label>
  );
}
