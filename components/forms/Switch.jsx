import React from 'react';

/**
 * Switch — on/off toggle for settings (e.g. show sold-out, dark mode).
 */
export function Switch({ checked = false, onChange, disabled = false, size = 'md', label, style = {} }) {
  const dims = { sm: { w: 38, h: 22, k: 16 }, md: { w: 46, h: 27, k: 21 } };
  const d = dims[size] || dims.md;
  const toggle = () => !disabled && onChange && onChange(!checked);
  const control = (
    <span
      role="switch" aria-checked={checked} tabIndex={0} onClick={toggle}
      onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } }}
      style={{
        width: d.w, height: d.h, borderRadius: 'var(--radius-pill)', flex: 'none',
        background: checked ? 'var(--brand)' : 'var(--neutral-300)',
        position: 'relative', cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1, transition: 'background var(--dur-base) var(--ease-out)',
        display: 'inline-block',
      }}
    >
      <span style={{
        position: 'absolute', top: '50%', left: checked ? d.w - d.k - 3 : 3,
        width: d.k, height: d.k, borderRadius: '50%', background: '#fff',
        transform: 'translateY(-50%)', boxShadow: 'var(--shadow-sm)',
        transition: 'left var(--dur-base) var(--ease-spring)',
      }} />
    </span>
  );
  if (!label) return control;
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: 'pointer', ...style }}>
      {control}
      <span style={{ font: 'var(--font-body)', color: 'var(--text-primary)' }}>{label}</span>
    </label>
  );
}
