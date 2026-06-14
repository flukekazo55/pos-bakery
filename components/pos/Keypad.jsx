import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * Keypad — numeric entry pad for cash tendered. Emits digit strings on press,
 * plus 'back' and 'clear'. Stateless — parent owns the value.
 */
export function Keypad({ onPress, onBackspace, onClear, quickCash = [100, 500, 1000], onQuick, style = {} }) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'back'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, ...style }}>
      {onQuick && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${quickCash.length}, 1fr)`, gap: 10 }}>
          {quickCash.map((amt) => (
            <button key={amt} type="button" onClick={() => onQuick(amt)}
              style={{
                height: 44, borderRadius: 'var(--radius-md)', cursor: 'pointer',
                background: 'var(--brand-subtle)', color: 'var(--text-brand)',
                border: '1px solid transparent', fontFamily: 'var(--font-mono)',
                fontWeight: 600, fontSize: 15, WebkitTapHighlightColor: 'transparent',
              }}>฿{amt}</button>
          ))}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {keys.map((k) => {
          const isBack = k === 'back';
          return (
            <button
              key={k} type="button"
              onClick={() => isBack ? (onBackspace && onBackspace()) : (onPress && onPress(k))}
              style={{
                height: 58, borderRadius: 'var(--radius-md)', cursor: 'pointer',
                background: 'var(--surface-card)', border: '1px solid var(--border-default)',
                color: 'var(--text-primary)', fontFamily: 'var(--font-mono)',
                fontWeight: 600, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'var(--shadow-xs)', transition: 'background var(--dur-fast), transform var(--dur-fast)',
                WebkitTapHighlightColor: 'transparent',
              }}
              onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.96)'; e.currentTarget.style.background = 'var(--surface-sunken)'; }}
              onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = 'var(--surface-card)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = 'var(--surface-card)'; }}
            >
              {isBack ? <Icon name="arrow-left" size={22} /> : k}
            </button>
          );
        })}
      </div>
      {onClear && (
        <button type="button" onClick={onClear}
          style={{
            height: 44, borderRadius: 'var(--radius-md)', cursor: 'pointer',
            background: 'transparent', color: 'var(--text-tertiary)', border: '1px solid var(--border-default)',
            fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 14, WebkitTapHighlightColor: 'transparent',
          }}>ล้าง · Clear</button>
      )}
    </div>
  );
}
