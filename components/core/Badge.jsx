import React from 'react';

/**
 * Badge — small status / count pill. Tones map to semantic intents.
 */
export function Badge({ children, tone = 'neutral', variant = 'soft', size = 'md', style = {} }) {
  const tones = {
    neutral: { soft: ['var(--neutral-100)', 'var(--text-secondary)'], solid: ['var(--neutral-700)', '#fff'] },
    brand:   { soft: ['var(--brand-subtle)', 'var(--text-brand)'], solid: ['var(--brand)', '#fff'] },
    success: { soft: ['var(--success-subtle)', 'var(--success-hover)'], solid: ['var(--success)', '#fff'] },
    warning: { soft: ['var(--warning-subtle)', 'var(--warning-hover)'], solid: ['var(--warning)', '#fff'] },
    danger:  { soft: ['var(--danger-subtle)', 'var(--danger-hover)'], solid: ['var(--danger)', '#fff'] },
    info:    { soft: ['var(--info-subtle)', 'var(--info-hover)'], solid: ['var(--info)', '#fff'] },
  };
  const [bg, fg] = (tones[tone] || tones.neutral)[variant] || tones.neutral.soft;
  const sizes = { sm: { h: 18, px: 7, fs: 11 }, md: { h: 22, px: 9, fs: 12 }, lg: { h: 26, px: 11, fs: 13 } };
  const s = sizes[size] || sizes.md;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      height: s.h, padding: `0 ${s.px}px`, minWidth: s.h,
      background: bg, color: fg, fontSize: s.fs, fontWeight: 600,
      fontFamily: 'var(--font-sans)', borderRadius: 'var(--radius-pill)',
      lineHeight: 1, whiteSpace: 'nowrap', ...style,
    }}>{children}</span>
  );
}
