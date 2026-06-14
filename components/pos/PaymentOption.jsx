import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * PaymentOption — large selectable tile for a payment channel (cash / transfer).
 * Channel colors its selected state (cash → green, transfer → blue).
 */
export function PaymentOption({ method = 'cash', title, subtitle, selected = false, onClick, style = {} }) {
  const cfg = {
    cash: { icon: 'cash', color: 'var(--pay-cash)', subtle: 'var(--success-subtle)' },
    transfer: { icon: 'qr', color: 'var(--pay-transfer)', subtle: 'var(--info-subtle)' },
    card: { icon: 'card', color: 'var(--info)', subtle: 'var(--info-subtle)' },
  }[method] || { icon: 'wallet', color: 'var(--brand)', subtle: 'var(--brand-subtle)' };
  return (
    <button
      type="button" onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 14, width: '100%', padding: '16px 18px',
        textAlign: 'left', cursor: 'pointer', borderRadius: 'var(--radius-lg)',
        background: selected ? cfg.subtle : 'var(--surface-card)',
        border: `1.5px solid ${selected ? cfg.color : 'var(--border-default)'}`,
        boxShadow: selected ? 'none' : 'var(--shadow-xs)',
        transition: 'border-color var(--dur-fast), background var(--dur-fast)',
        WebkitTapHighlightColor: 'transparent', font: 'inherit',
        ...style,
      }}
    >
      <span style={{
        width: 46, height: 46, flex: 'none', borderRadius: 'var(--radius-md)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: selected ? cfg.color : cfg.subtle, color: selected ? '#fff' : cfg.color,
        transition: 'background var(--dur-fast)',
      }}>
        <Icon name={cfg.icon} size={24} />
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', font: 'var(--weight-semibold) 16px/1.2 var(--font-sans)', color: 'var(--text-primary)' }}>{title}</span>
        {subtitle && <span style={{ display: 'block', fontSize: 13, color: 'var(--text-tertiary)', marginTop: 2 }}>{subtitle}</span>}
      </span>
      <span style={{
        width: 22, height: 22, flex: 'none', borderRadius: '50%',
        border: `2px solid ${selected ? cfg.color : 'var(--border-strong)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: selected ? cfg.color : 'transparent',
      }}>
        {selected && <Icon name="check" size={13} style={{ color: '#fff' }} strokeWidth={3} />}
      </span>
    </button>
  );
}
