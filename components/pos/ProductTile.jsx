import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * ProductTile — selectable pastry card for the menu grid.
 * Shows a thumbnail (image or tinted placeholder), bilingual name, price and an
 * add affordance. Tapping anywhere adds to cart. Sold-out dims & disables.
 */
const TINTS = [
  ['var(--rasp-50)', 'var(--rasp-300)'],
  ['var(--caramel-50)', 'var(--caramel-500)'],
  ['var(--green-50)', 'var(--green-500)'],
  ['var(--blue-50)', 'var(--blue-500)'],
];
export function ProductTile({
  name, nameEn, price, image = null, badge = null, soldOut = false,
  qtyInCart = 0, onAdd, tintIndex = 0, style = {},
}) {
  const [bg, fg] = TINTS[tintIndex % TINTS.length];
  return (
    <button
      type="button" disabled={soldOut} onClick={() => !soldOut && onAdd && onAdd()}
      style={{
        position: 'relative', display: 'flex', flexDirection: 'column', textAlign: 'left',
        padding: 10, gap: 10, background: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-xs)', cursor: soldOut ? 'not-allowed' : 'pointer',
        opacity: soldOut ? 0.55 : 1, transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base)',
        WebkitTapHighlightColor: 'transparent', font: 'inherit',
        ...style,
      }}
      onMouseEnter={(e) => { if (!soldOut) { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-2px)'; } }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-xs)'; e.currentTarget.style.transform = 'translateY(0)'; }}
      onMouseDown={(e) => { if (!soldOut) e.currentTarget.style.transform = 'scale(0.98)'; }}
      onMouseUp={(e) => { if (!soldOut) e.currentTarget.style.transform = 'translateY(-2px)'; }}
    >
      <div style={{
        position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 'var(--radius-md)',
        background: image ? `url(${image}) center/cover` : bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
      }}>
        {!image && <Icon name="croissant" size={40} style={{ color: fg, opacity: 0.7 }} />}
        {badge && (
          <span style={{
            position: 'absolute', top: 8, left: 8, height: 22, padding: '0 9px',
            display: 'inline-flex', alignItems: 'center', background: 'var(--brand)',
            color: '#fff', fontSize: 11, fontWeight: 600, borderRadius: 'var(--radius-pill)',
          }}>{badge}</span>
        )}
        {soldOut && (
          <span style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(31,26,23,0.45)', color: '#fff', fontSize: 13, fontWeight: 600,
          }}>หมด · Sold out</span>
        )}
        {qtyInCart > 0 && (
          <span style={{
            position: 'absolute', top: 8, right: 8, minWidth: 24, height: 24, padding: '0 6px',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--brand)', color: '#fff', fontSize: 12, fontWeight: 700,
            borderRadius: 'var(--radius-pill)', boxShadow: 'var(--shadow-sm)',
            fontFamily: 'var(--font-mono)',
          }}>{qtyInCart}</span>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 2px 2px' }}>
        <span style={{ font: 'var(--weight-semibold) 14px/1.25 var(--font-sans)', color: 'var(--text-primary)' }}>{name}</span>
        {nameEn && <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{nameEn}</span>}
        <span style={{
          marginTop: 4, fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums',
          fontWeight: 600, fontSize: 15, color: 'var(--text-brand)',
        }}>฿{Number(price).toFixed(0)}</span>
      </div>
    </button>
  );
}
