import React from 'react';

/**
 * Avatar — circular initials/identity chip for the logged-in seller.
 * Renders initials on a deterministic warm tint, or an image if `src` given.
 */
export function Avatar({ name = '', src = null, size = 40, style = {} }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase();
  const tints = [
    ['var(--rasp-100)', 'var(--rasp-700)'],
    ['var(--caramel-50)', 'var(--caramel-500)'],
    ['var(--green-50)', 'var(--green-600)'],
    ['var(--blue-50)', 'var(--blue-600)'],
  ];
  let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  const [bg, fg] = tints[h % tints.length];
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%', flex: 'none',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      background: src ? `url(${src}) center/cover` : bg, color: fg,
      fontWeight: 600, fontSize: size * 0.38, fontFamily: 'var(--font-sans)',
      border: '1px solid var(--border-subtle)', userSelect: 'none', ...style,
    }}>{!src && initials}</span>
  );
}
