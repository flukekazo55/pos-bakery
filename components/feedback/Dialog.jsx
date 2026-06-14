import React from 'react';
import { Button } from '../core/Button.jsx';

/**
 * Dialog — centered modal for confirmations (e.g. void bill). Controlled via
 * `open`. Renders an overlay; clicking it calls onClose.
 */
export function Dialog({
  open, title, children, onClose,
  confirmLabel = 'ยืนยัน', cancelLabel = 'ยกเลิก',
  confirmVariant = 'primary', onConfirm, tone = 'default',
}) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 'var(--z-modal)', background: 'var(--surface-overlay)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        animation: 'pb-fade var(--dur-base) var(--ease-out)',
      }}
    >
      <style>{'@keyframes pb-fade{from{opacity:0}to{opacity:1}}@keyframes pb-pop{from{opacity:0;transform:translateY(12px) scale(0.98)}to{opacity:1;transform:none}}'}</style>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(420px, 100%)', background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)', padding: 24, animation: 'pb-pop var(--dur-base) var(--ease-out)',
        }}
      >
        {title && <h3 style={{ font: 'var(--font-h2)', color: 'var(--text-primary)', margin: '0 0 8px' }}>{title}</h3>}
        <div style={{ font: 'var(--font-body)', color: 'var(--text-secondary)', marginBottom: 22 }}>{children}</div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Button variant="ghost" onClick={onClose}>{cancelLabel}</Button>
          <Button variant={confirmVariant} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
