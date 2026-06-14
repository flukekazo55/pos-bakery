import React from 'react';
import { QuantityStepper } from '../forms/QuantityStepper.jsx';
import { IconButton } from '../core/IconButton.jsx';

/**
 * CartLine — one row in the order cart: name, unit price, quantity stepper,
 * line total and a remove control.
 */
export function CartLine({ name, nameEn, price, qty = 1, onQty, onRemove, style = {} }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 4px',
      borderBottom: '1px solid var(--border-subtle)', ...style,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ font: 'var(--weight-medium) 15px/1.3 var(--font-sans)', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>฿{Number(price).toFixed(0)} · ต่อชิ้น</div>
      </div>
      <QuantityStepper value={qty} min={1} onChange={onQty} size="sm" />
      <div style={{
        minWidth: 64, textAlign: 'right', fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums', fontWeight: 600, fontSize: 15, color: 'var(--text-primary)',
      }}>฿{(price * qty).toFixed(0)}</div>
      <IconButton name="trash" label="ลบรายการ" tone="danger" variant="ghost" size="sm" onClick={onRemove} />
    </div>
  );
}
