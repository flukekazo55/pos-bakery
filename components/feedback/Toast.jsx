import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * Toast — transient confirmation banner (e.g. "บันทึกออเดอร์แล้ว"). Render inline;
 * the parent controls visibility/auto-dismiss.
 */
export function Toast({ tone = 'success', title, message, icon, onClose, style = {} }) {
  const cfg = {
    success: { color: 'var(--success)', subtle: 'var(--success-subtle)', icon: 'check-circle' },
    info: { color: 'var(--info)', subtle: 'var(--info-subtle)', icon: 'receipt' },
    danger: { color: 'var(--danger)', subtle: 'var(--danger-subtle)', icon: 'x' },
    brand: { color: 'var(--brand)', subtle: 'var(--brand-subtle)', icon: 'bag' },
  }[tone] || {};
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
      minWidth: 280, maxWidth: 420, background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)', ...style,
    }}>
      <span style={{
        width: 38, height: 38, flex: 'none', borderRadius: 'var(--radius-md)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: cfg.subtle, color: cfg.color,
      }}>
        <Icon name={icon || cfg.icon} size={22} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ font: 'var(--weight-semibold) 15px/1.3 var(--font-sans)', color: 'var(--text-primary)' }}>{title}</div>}
        {message && <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 1 }}>{message}</div>}
      </div>
      {onClose && (
        <button type="button" aria-label="close" onClick={onClose}
          style={{ border: 'none', background: 'transparent', color: 'var(--text-tertiary)', cursor: 'pointer', display: 'flex', padding: 4 }}>
          <Icon name="x" size={18} />
        </button>
      )}
    </div>
  );
}
