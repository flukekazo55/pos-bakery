/* @ds-bundle: {"format":3,"namespace":"POSBakeryDesignSystem_63c9c4","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"ICON_NAMES","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"QuantityStepper","sourcePath":"components/forms/QuantityStepper.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"CartLine","sourcePath":"components/pos/CartLine.jsx"},{"name":"CategoryPill","sourcePath":"components/pos/CategoryPill.jsx"},{"name":"Keypad","sourcePath":"components/pos/Keypad.jsx"},{"name":"PaymentOption","sourcePath":"components/pos/PaymentOption.jsx"},{"name":"ProductTile","sourcePath":"components/pos/ProductTile.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"92a860c7b414","components/core/Badge.jsx":"ef20a11cfec9","components/core/Button.jsx":"a8b4c4170202","components/core/Card.jsx":"68d660d37703","components/core/Icon.jsx":"9936b6d6473c","components/core/IconButton.jsx":"92609774f6ef","components/feedback/Dialog.jsx":"bf810f4a2c57","components/feedback/Toast.jsx":"c29aa891fd89","components/forms/Input.jsx":"f0897fbdcf2e","components/forms/QuantityStepper.jsx":"638012db8a93","components/forms/Switch.jsx":"a5fb688447c1","components/pos/CartLine.jsx":"d73bd8bf9bbc","components/pos/CategoryPill.jsx":"42f25ebd94ef","components/pos/Keypad.jsx":"3ec5b8d10b5d","components/pos/PaymentOption.jsx":"470c37b3f095","components/pos/ProductTile.jsx":"2f6dbb1f96f3","ui_kits/pos/AppShell.jsx":"2ec3b81c4ed4","ui_kits/pos/HistoryScreen.jsx":"88a59d3782b2","ui_kits/pos/LoginScreen.jsx":"d6741a8c46fd","ui_kits/pos/PaymentScreen.jsx":"a636af62b2c6","ui_kits/pos/PosScreen.jsx":"1ef853575a7f","ui_kits/pos/ReceiptScreen.jsx":"60cb4116b8b1","ui_kits/pos/SettingsScreen.jsx":"44b2fe57dc78","ui_kits/pos/data.js":"23381990f265"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.POSBakeryDesignSystem_63c9c4 = window.POSBakeryDesignSystem_63c9c4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
/**
 * Avatar — circular initials/identity chip for the logged-in seller.
 * Renders initials on a deterministic warm tint, or an image if `src` given.
 */
function Avatar({
  name = '',
  src = null,
  size = 40,
  style = {}
}) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase();
  const tints = [['var(--rasp-100)', 'var(--rasp-700)'], ['var(--caramel-50)', 'var(--caramel-500)'], ['var(--green-50)', 'var(--green-600)'], ['var(--blue-50)', 'var(--blue-600)']];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = h * 31 + name.charCodeAt(i) >>> 0;
  const [bg, fg] = tints[h % tints.length];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: src ? `url(${src}) center/cover` : bg,
      color: fg,
      fontWeight: 600,
      fontSize: size * 0.38,
      fontFamily: 'var(--font-sans)',
      border: '1px solid var(--border-subtle)',
      userSelect: 'none',
      ...style
    }
  }, !src && initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
/**
 * Badge — small status / count pill. Tones map to semantic intents.
 */
function Badge({
  children,
  tone = 'neutral',
  variant = 'soft',
  size = 'md',
  style = {}
}) {
  const tones = {
    neutral: {
      soft: ['var(--neutral-100)', 'var(--text-secondary)'],
      solid: ['var(--neutral-700)', '#fff']
    },
    brand: {
      soft: ['var(--brand-subtle)', 'var(--text-brand)'],
      solid: ['var(--brand)', '#fff']
    },
    success: {
      soft: ['var(--success-subtle)', 'var(--success-hover)'],
      solid: ['var(--success)', '#fff']
    },
    warning: {
      soft: ['var(--warning-subtle)', 'var(--warning-hover)'],
      solid: ['var(--warning)', '#fff']
    },
    danger: {
      soft: ['var(--danger-subtle)', 'var(--danger-hover)'],
      solid: ['var(--danger)', '#fff']
    },
    info: {
      soft: ['var(--info-subtle)', 'var(--info-hover)'],
      solid: ['var(--info)', '#fff']
    }
  };
  const [bg, fg] = (tones[tone] || tones.neutral)[variant] || tones.neutral.soft;
  const sizes = {
    sm: {
      h: 18,
      px: 7,
      fs: 11
    },
    md: {
      h: 22,
      px: 9,
      fs: 12
    },
    lg: {
      h: 26,
      px: 11,
      fs: 13
    }
  };
  const s = sizes[size] || sizes.md;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: s.h,
      padding: `0 ${s.px}px`,
      minWidth: s.h,
      background: bg,
      color: fg,
      fontSize: s.fs,
      fontWeight: 600,
      fontFamily: 'var(--font-sans)',
      borderRadius: 'var(--radius-pill)',
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — primary action control for POS-Bakery.
 * Variants: primary (raspberry), secondary (outline), ghost, success (cash),
 * info (transfer/QR), danger (void). Sizes sm / md / lg. Full-width optional.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  iconLeft = null,
  iconRight = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      height: 36,
      padding: '0 14px',
      fontSize: 13,
      radius: 'var(--radius-sm)',
      gap: 6
    },
    md: {
      height: 44,
      padding: '0 20px',
      fontSize: 15,
      radius: 'var(--radius-md)',
      gap: 8
    },
    lg: {
      height: 54,
      padding: '0 28px',
      fontSize: 17,
      radius: 'var(--radius-md)',
      gap: 10
    }
  };
  const variants = {
    primary: {
      background: 'var(--brand)',
      color: 'var(--text-on-brand)',
      border: '1px solid transparent',
      shadow: 'var(--shadow-sm)'
    },
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-strong)',
      shadow: 'var(--shadow-xs)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid transparent',
      shadow: 'none'
    },
    success: {
      background: 'var(--success)',
      color: '#fff',
      border: '1px solid transparent',
      shadow: 'var(--shadow-sm)'
    },
    info: {
      background: 'var(--info)',
      color: '#fff',
      border: '1px solid transparent',
      shadow: 'var(--shadow-sm)'
    },
    danger: {
      background: 'var(--danger-subtle)',
      color: 'var(--danger-hover)',
      border: '1px solid transparent',
      shadow: 'none'
    }
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled || loading,
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      width: fullWidth ? '100%' : 'auto',
      font: `var(--weight-semibold) ${s.fontSize}px/1 var(--font-sans)`,
      color: v.color,
      background: v.background,
      border: v.border,
      borderRadius: s.radius,
      boxShadow: v.shadow,
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-fast), filter var(--dur-fast)',
      whiteSpace: 'nowrap',
      userSelect: 'none',
      WebkitTapHighlightColor: 'transparent',
      ...style
    },
    onMouseDown: e => {
      if (!disabled && !loading) e.currentTarget.style.transform = 'scale(0.97)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), loading ? /*#__PURE__*/React.createElement(Spinner, null) : iconLeft, children, !loading && iconRight);
}
function Spinner() {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 15,
      height: 15,
      borderRadius: '50%',
      border: '2px solid currentColor',
      borderTopColor: 'transparent',
      display: 'inline-block',
      animation: 'pb-spin 0.6s linear infinite'
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes pb-spin{to{transform:rotate(360deg)}}'));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — surface container with consistent radius, border and elevation.
 */
function Card({
  children,
  padding = 16,
  elevated = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: elevated ? 'var(--shadow-md)' : 'var(--shadow-xs)',
      padding,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — POS-Bakery's minimal line-icon set.
 * 24px grid, 1.75 stroke, round caps/joins. Lucide-inspired, drawn in-house so
 * the bundle is self-contained. Color follows `currentColor`; size in px.
 */
const PATHS = {
  plus: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "5",
    x2: "12",
    y2: "19"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  })),
  minus: /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }),
  x: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  })),
  check: /*#__PURE__*/React.createElement("polyline", {
    points: "4 12 10 18 20 6"
  }),
  'check-circle': /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "8 12 11 15 16 9"
  })),
  search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "16.5",
    y1: "16.5",
    x2: "21",
    y2: "21"
  })),
  trash: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
    points: "4 7 20 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "10",
    y1: "11",
    x2: "10",
    y2: "17"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    y1: "11",
    x2: "14",
    y2: "17"
  })),
  printer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polyline", {
    points: "6 9 6 3 18 3 18 9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "14",
    width: "12",
    height: "7",
    rx: "1"
  })),
  cash: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "6",
    width: "20",
    height: "12",
    rx: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "12",
    x2: "6",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "12",
    x2: "18",
    y2: "12"
  })),
  qr: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "4",
    width: "6",
    height: "6",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "4",
    width: "6",
    height: "6",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "14",
    width: "6",
    height: "6",
    rx: "1"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    y1: "14",
    x2: "14",
    y2: "17"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "17",
    y1: "14",
    x2: "20",
    y2: "14"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "14",
    x2: "20",
    y2: "20"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    y1: "20",
    x2: "17",
    y2: "20"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "17",
    y1: "17",
    x2: "17",
    y2: "17"
  })),
  card: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "5",
    width: "20",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "10",
    x2: "22",
    y2: "10"
  })),
  wallet: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "13",
    r: "1.2"
  })),
  user: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 21c0-4 3.6-6 8-6s8 2 8 6"
  })),
  settings: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"
  })),
  clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 7 12 12 16 14"
  })),
  'chevron-left': /*#__PURE__*/React.createElement("polyline", {
    points: "15 5 8 12 15 19"
  }),
  'chevron-right': /*#__PURE__*/React.createElement("polyline", {
    points: "9 5 16 12 9 19"
  }),
  'chevron-down': /*#__PURE__*/React.createElement("polyline", {
    points: "5 9 12 16 19 9"
  }),
  'arrow-left': /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "12",
    x2: "5",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "11 5 4 12 11 19"
  })),
  bag: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 8h14l-1 12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 8Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 8V6a3 3 0 0 1 6 0v2"
  })),
  tag: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9-9-9Z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "1.4"
  })),
  home: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M4 11l8-7 8 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9"
  })),
  grid: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "4",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13",
    y: "4",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "13",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13",
    y: "13",
    width: "7",
    height: "7",
    rx: "1.5"
  })),
  menu: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "7",
    x2: "20",
    y2: "7"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "12",
    x2: "20",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "17",
    x2: "20",
    y2: "17"
  })),
  percent: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "19",
    y1: "5",
    x2: "5",
    y2: "19"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7.5",
    cy: "7.5",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16.5",
    cy: "16.5",
    r: "2.5"
  })),
  receipt: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 3l1.4 1.2L8 3l1.6 1.2L11 3l1.4 1.2L14 3l1.6 1.2L17 3v17l-1.4-1.2L14 20l-1.6-1.2L11 20l-1.4-1.2L8 20l-1.6-1.2L5 20V3Z"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "9",
    x2: "14",
    y2: "9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "13",
    x2: "14",
    y2: "13"
  })),
  sun: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"
  })),
  moon: /*#__PURE__*/React.createElement("path", {
    d: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"
  }),
  croissant: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 18c4-1 6-3 7-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 19c6-2 9-5 11-11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 5c-1 4-3 6-7 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 5l1-1M5 18l-1 1"
  })),
  'dot-grid': /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "1.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "6",
    r: "1.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "6",
    r: "1.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "12",
    r: "1.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "12",
    r: "1.4"
  })),
  'chart': /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "20",
    x2: "20",
    y2: "20"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "11",
    width: "3",
    height: "6",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "11",
    y: "7",
    width: "3",
    height: "10",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "16",
    y: "13",
    width: "3",
    height: "4",
    rx: "0.5"
  })),
  edit: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M4 20h4l11-11a2 2 0 0 0-3-3L5 17v3Z"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "13.5",
    y1: "6.5",
    x2: "17.5",
    y2: "10.5"
  })),
  filter: /*#__PURE__*/React.createElement("polygon", {
    points: "3 5 21 5 14 13 14 19 10 21 10 13 3 5"
  })
};
function Icon({
  name,
  size = 22,
  strokeWidth = 1.75,
  style = {},
  ...rest
}) {
  const body = PATHS[name];
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: 'block',
      flex: 'none',
      ...style
    },
    "aria-hidden": "true"
  }, rest), body || null);
}
const ICON_NAMES = Object.keys(PATHS);
Object.assign(__ds_scope, { Icon, ICON_NAMES });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — square tappable control wrapping a single Icon.
 * Variants: ghost (default), soft, solid, outline. Honors 44px tap target at md.
 */
function IconButton({
  name,
  label,
  variant = 'ghost',
  size = 'md',
  tone = 'neutral',
  disabled = false,
  onClick,
  style = {},
  children,
  ...rest
}) {
  const sizes = {
    sm: 34,
    md: 44,
    lg: 52
  };
  const iconSizes = {
    sm: 18,
    md: 22,
    lg: 26
  };
  const dim = sizes[size] || sizes.md;
  const palette = {
    neutral: {
      fg: 'var(--text-secondary)',
      soft: 'var(--neutral-100)',
      solid: 'var(--neutral-800)'
    },
    brand: {
      fg: 'var(--brand)',
      soft: 'var(--brand-subtle)',
      solid: 'var(--brand)'
    },
    danger: {
      fg: 'var(--danger)',
      soft: 'var(--danger-subtle)',
      solid: 'var(--danger)'
    }
  }[tone] || {
    fg: 'var(--text-secondary)',
    soft: 'var(--neutral-100)',
    solid: 'var(--neutral-800)'
  };
  const variants = {
    ghost: {
      background: 'transparent',
      color: palette.fg,
      border: '1px solid transparent'
    },
    soft: {
      background: palette.soft,
      color: palette.fg,
      border: '1px solid transparent'
    },
    outline: {
      background: 'var(--surface-card)',
      color: palette.fg,
      border: '1px solid var(--border-strong)'
    },
    solid: {
      background: palette.solid,
      color: '#fff',
      border: '1px solid transparent'
    }
  };
  const v = variants[variant] || variants.ghost;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    disabled: disabled,
    onClick: onClick,
    style: {
      width: dim,
      height: dim,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-fast)',
      WebkitTapHighlightColor: 'transparent',
      ...v,
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.92)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), children || /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: iconSizes[size]
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
/**
 * Dialog — centered modal for confirmations (e.g. void bill). Controlled via
 * `open`. Renders an overlay; clicking it calls onClose.
 */
function Dialog({
  open,
  title,
  children,
  onClose,
  confirmLabel = 'ยืนยัน',
  cancelLabel = 'ยกเลิก',
  confirmVariant = 'primary',
  onConfirm,
  tone = 'default'
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 'var(--z-modal)',
      background: 'var(--surface-overlay)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      animation: 'pb-fade var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes pb-fade{from{opacity:0}to{opacity:1}}@keyframes pb-pop{from{opacity:0;transform:translateY(12px) scale(0.98)}to{opacity:1;transform:none}}'), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 'min(420px, 100%)',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-xl)',
      padding: 24,
      animation: 'pb-pop var(--dur-base) var(--ease-out)'
    }
  }, title && /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--font-h2)',
      color: 'var(--text-primary)',
      margin: '0 0 8px'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--font-body)',
      color: 'var(--text-secondary)',
      marginBottom: 22
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    onClick: onClose
  }, cancelLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: confirmVariant,
    onClick: onConfirm
  }, confirmLabel))));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
/**
 * Toast — transient confirmation banner (e.g. "บันทึกออเดอร์แล้ว"). Render inline;
 * the parent controls visibility/auto-dismiss.
 */
function Toast({
  tone = 'success',
  title,
  message,
  icon,
  onClose,
  style = {}
}) {
  const cfg = {
    success: {
      color: 'var(--success)',
      subtle: 'var(--success-subtle)',
      icon: 'check-circle'
    },
    info: {
      color: 'var(--info)',
      subtle: 'var(--info-subtle)',
      icon: 'receipt'
    },
    danger: {
      color: 'var(--danger)',
      subtle: 'var(--danger-subtle)',
      icon: 'x'
    },
    brand: {
      color: 'var(--brand)',
      subtle: 'var(--brand-subtle)',
      icon: 'bag'
    }
  }[tone] || {};
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 14px',
      minWidth: 280,
      maxWidth: 420,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      flex: 'none',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: cfg.subtle,
      color: cfg.color
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon || cfg.icon,
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--weight-semibold) 15px/1.3 var(--font-sans)',
      color: 'var(--text-primary)'
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "close",
    onClick: onClose,
    style: {
      border: 'none',
      background: 'transparent',
      color: 'var(--text-tertiary)',
      cursor: 'pointer',
      display: 'flex',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 18
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — text field with optional label, prefix/suffix adornments and sizes.
 */
function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  prefix = null,
  suffix = null,
  size = 'md',
  invalid = false,
  disabled = false,
  id,
  style = {},
  inputStyle = {},
  ...rest
}) {
  const sizes = {
    sm: {
      h: 38,
      fs: 14,
      px: 12
    },
    md: {
      h: 46,
      fs: 15,
      px: 14
    },
    lg: {
      h: 54,
      fs: 17,
      px: 16
    }
  };
  const s = sizes[size] || sizes.md;
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--font-label)',
      color: 'var(--text-secondary)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: s.h,
      padding: `0 ${s.px}px`,
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: `1px solid ${invalid ? 'var(--danger)' : focus ? 'var(--border-focus)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus ? 'var(--ring)' : 'none',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-tertiary)',
      display: 'flex'
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: `var(--weight-regular) ${s.fs}px/1.2 var(--font-sans)`,
      color: 'var(--text-primary)',
      ...inputStyle
    }
  }, rest)), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-tertiary)',
      display: 'flex'
    }
  }, suffix)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/QuantityStepper.jsx
try { (() => {
/**
 * QuantityStepper — minus / value / plus control for cart line quantities.
 * Clamps to [min, max]. Tap targets sized for touch.
 */
function QuantityStepper({
  value = 1,
  min = 0,
  max = 99,
  onChange,
  size = 'md',
  style = {}
}) {
  const dims = {
    sm: {
      btn: 30,
      h: 30,
      w: 34,
      fs: 14
    },
    md: {
      btn: 38,
      h: 38,
      w: 42,
      fs: 16
    },
    lg: {
      btn: 46,
      h: 46,
      w: 52,
      fs: 18
    }
  };
  const d = dims[size] || dims.md;
  const set = n => onChange && onChange(Math.max(min, Math.min(max, n)));
  const btn = (dir, icon, disabled) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": dir,
    disabled: disabled,
    onClick: () => set(value + (dir === 'inc' ? 1 : -1)),
    style: {
      width: d.btn,
      height: d.h,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      background: 'transparent',
      cursor: disabled ? 'not-allowed' : 'pointer',
      color: disabled ? 'var(--text-disabled)' : 'var(--text-primary)',
      borderRadius: 'var(--radius-sm)',
      transition: 'background var(--dur-fast)',
      WebkitTapHighlightColor: 'transparent'
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.background = 'var(--surface-sunken)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = 'transparent';
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: d.fs + 2
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-md)',
      padding: 2,
      ...style
    }
  }, btn('dec', 'minus', value <= min), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: d.w,
      textAlign: 'center',
      fontFamily: 'var(--font-mono)',
      fontVariantNumeric: 'tabular-nums',
      fontSize: d.fs,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, value), btn('inc', 'plus', value >= max));
}
Object.assign(__ds_scope, { QuantityStepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/QuantityStepper.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
/**
 * Switch — on/off toggle for settings (e.g. show sold-out, dark mode).
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  size = 'md',
  label,
  style = {}
}) {
  const dims = {
    sm: {
      w: 38,
      h: 22,
      k: 16
    },
    md: {
      w: 46,
      h: 27,
      k: 21
    }
  };
  const d = dims[size] || dims.md;
  const toggle = () => !disabled && onChange && onChange(!checked);
  const control = /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": checked,
    tabIndex: 0,
    onClick: toggle,
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    },
    style: {
      width: d.w,
      height: d.h,
      borderRadius: 'var(--radius-pill)',
      flex: 'none',
      background: checked ? 'var(--brand)' : 'var(--neutral-300)',
      position: 'relative',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background var(--dur-base) var(--ease-out)',
      display: 'inline-block'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: '50%',
      left: checked ? d.w - d.k - 3 : 3,
      width: d.k,
      height: d.k,
      borderRadius: '50%',
      background: '#fff',
      transform: 'translateY(-50%)',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--dur-base) var(--ease-spring)'
    }
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'pointer',
      ...style
    }
  }, control, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--font-body)',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/pos/CartLine.jsx
try { (() => {
/**
 * CartLine — one row in the order cart: name, unit price, quantity stepper,
 * line total and a remove control.
 */
function CartLine({
  name,
  nameEn,
  price,
  qty = 1,
  onQty,
  onRemove,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 4px',
      borderBottom: '1px solid var(--border-subtle)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--weight-medium) 15px/1.3 var(--font-sans)',
      color: 'var(--text-primary)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-tertiary)',
      marginTop: 2
    }
  }, "\u0E3F", Number(price).toFixed(0), " \xB7 \u0E15\u0E48\u0E2D\u0E0A\u0E34\u0E49\u0E19")), /*#__PURE__*/React.createElement(__ds_scope.QuantityStepper, {
    value: qty,
    min: 1,
    onChange: onQty,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 64,
      textAlign: 'right',
      fontFamily: 'var(--font-mono)',
      fontVariantNumeric: 'tabular-nums',
      fontWeight: 600,
      fontSize: 15,
      color: 'var(--text-primary)'
    }
  }, "\u0E3F", (price * qty).toFixed(0)), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "trash",
    label: "\u0E25\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23",
    tone: "danger",
    variant: "ghost",
    size: "sm",
    onClick: onRemove
  }));
}
Object.assign(__ds_scope, { CartLine });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pos/CartLine.jsx", error: String((e && e.message) || e) }); }

// components/pos/CategoryPill.jsx
try { (() => {
/**
 * CategoryPill — horizontal category filter chip with optional count.
 */
function CategoryPill({
  label,
  count,
  active = false,
  onClick,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      height: 40,
      padding: '0 16px',
      borderRadius: 'var(--radius-pill)',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      font: 'var(--weight-medium) 14px/1 var(--font-sans)',
      background: active ? 'var(--brand)' : 'var(--surface-card)',
      color: active ? '#fff' : 'var(--text-secondary)',
      border: `1px solid ${active ? 'transparent' : 'var(--border-default)'}`,
      boxShadow: active ? 'var(--shadow-sm)' : 'none',
      transition: 'background var(--dur-fast), color var(--dur-fast)',
      WebkitTapHighlightColor: 'transparent',
      ...style
    }
  }, label, count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      fontWeight: 600,
      color: active ? 'rgba(255,255,255,0.85)' : 'var(--text-tertiary)'
    }
  }, count));
}
Object.assign(__ds_scope, { CategoryPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pos/CategoryPill.jsx", error: String((e && e.message) || e) }); }

// components/pos/Keypad.jsx
try { (() => {
/**
 * Keypad — numeric entry pad for cash tendered. Emits digit strings on press,
 * plus 'back' and 'clear'. Stateless — parent owns the value.
 */
function Keypad({
  onPress,
  onBackspace,
  onClear,
  quickCash = [100, 500, 1000],
  onQuick,
  style = {}
}) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'back'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      ...style
    }
  }, onQuick && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${quickCash.length}, 1fr)`,
      gap: 10
    }
  }, quickCash.map(amt => /*#__PURE__*/React.createElement("button", {
    key: amt,
    type: "button",
    onClick: () => onQuick(amt),
    style: {
      height: 44,
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      background: 'var(--brand-subtle)',
      color: 'var(--text-brand)',
      border: '1px solid transparent',
      fontFamily: 'var(--font-mono)',
      fontWeight: 600,
      fontSize: 15,
      WebkitTapHighlightColor: 'transparent'
    }
  }, "\u0E3F", amt))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 10
    }
  }, keys.map(k => {
    const isBack = k === 'back';
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      type: "button",
      onClick: () => isBack ? onBackspace && onBackspace() : onPress && onPress(k),
      style: {
        height: 58,
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        background: 'var(--surface-card)',
        border: '1px solid var(--border-default)',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        fontSize: 22,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'var(--shadow-xs)',
        transition: 'background var(--dur-fast), transform var(--dur-fast)',
        WebkitTapHighlightColor: 'transparent'
      },
      onMouseDown: e => {
        e.currentTarget.style.transform = 'scale(0.96)';
        e.currentTarget.style.background = 'var(--surface-sunken)';
      },
      onMouseUp: e => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.background = 'var(--surface-card)';
      },
      onMouseLeave: e => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.background = 'var(--surface-card)';
      }
    }, isBack ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "arrow-left",
      size: 22
    }) : k);
  })), onClear && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClear,
    style: {
      height: 44,
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      background: 'transparent',
      color: 'var(--text-tertiary)',
      border: '1px solid var(--border-default)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 14,
      WebkitTapHighlightColor: 'transparent'
    }
  }, "\u0E25\u0E49\u0E32\u0E07 \xB7 Clear"));
}
Object.assign(__ds_scope, { Keypad });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pos/Keypad.jsx", error: String((e && e.message) || e) }); }

// components/pos/PaymentOption.jsx
try { (() => {
/**
 * PaymentOption — large selectable tile for a payment channel (cash / transfer).
 * Channel colors its selected state (cash → green, transfer → blue).
 */
function PaymentOption({
  method = 'cash',
  title,
  subtitle,
  selected = false,
  onClick,
  style = {}
}) {
  const cfg = {
    cash: {
      icon: 'cash',
      color: 'var(--pay-cash)',
      subtle: 'var(--success-subtle)'
    },
    transfer: {
      icon: 'qr',
      color: 'var(--pay-transfer)',
      subtle: 'var(--info-subtle)'
    },
    card: {
      icon: 'card',
      color: 'var(--info)',
      subtle: 'var(--info-subtle)'
    }
  }[method] || {
    icon: 'wallet',
    color: 'var(--brand)',
    subtle: 'var(--brand-subtle)'
  };
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      width: '100%',
      padding: '16px 18px',
      textAlign: 'left',
      cursor: 'pointer',
      borderRadius: 'var(--radius-lg)',
      background: selected ? cfg.subtle : 'var(--surface-card)',
      border: `1.5px solid ${selected ? cfg.color : 'var(--border-default)'}`,
      boxShadow: selected ? 'none' : 'var(--shadow-xs)',
      transition: 'border-color var(--dur-fast), background var(--dur-fast)',
      WebkitTapHighlightColor: 'transparent',
      font: 'inherit',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 46,
      height: 46,
      flex: 'none',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: selected ? cfg.color : cfg.subtle,
      color: selected ? '#fff' : cfg.color,
      transition: 'background var(--dur-fast)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: cfg.icon,
    size: 24
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: 'var(--weight-semibold) 16px/1.2 var(--font-sans)',
      color: 'var(--text-primary)'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      color: 'var(--text-tertiary)',
      marginTop: 2
    }
  }, subtitle)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      flex: 'none',
      borderRadius: '50%',
      border: `2px solid ${selected ? cfg.color : 'var(--border-strong)'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: selected ? cfg.color : 'transparent'
    }
  }, selected && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 13,
    style: {
      color: '#fff'
    },
    strokeWidth: 3
  })));
}
Object.assign(__ds_scope, { PaymentOption });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pos/PaymentOption.jsx", error: String((e && e.message) || e) }); }

// components/pos/ProductTile.jsx
try { (() => {
/**
 * ProductTile — selectable pastry card for the menu grid.
 * Shows a thumbnail (image or tinted placeholder), bilingual name, price and an
 * add affordance. Tapping anywhere adds to cart. Sold-out dims & disables.
 */
const TINTS = [['var(--rasp-50)', 'var(--rasp-300)'], ['var(--caramel-50)', 'var(--caramel-500)'], ['var(--green-50)', 'var(--green-500)'], ['var(--blue-50)', 'var(--blue-500)']];
function ProductTile({
  name,
  nameEn,
  price,
  image = null,
  badge = null,
  soldOut = false,
  qtyInCart = 0,
  onAdd,
  tintIndex = 0,
  style = {}
}) {
  const [bg, fg] = TINTS[tintIndex % TINTS.length];
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: soldOut,
    onClick: () => !soldOut && onAdd && onAdd(),
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      textAlign: 'left',
      padding: 10,
      gap: 10,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)',
      cursor: soldOut ? 'not-allowed' : 'pointer',
      opacity: soldOut ? 0.55 : 1,
      transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base)',
      WebkitTapHighlightColor: 'transparent',
      font: 'inherit',
      ...style
    },
    onMouseEnter: e => {
      if (!soldOut) {
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-xs)';
      e.currentTarget.style.transform = 'translateY(0)';
    },
    onMouseDown: e => {
      if (!soldOut) e.currentTarget.style.transform = 'scale(0.98)';
    },
    onMouseUp: e => {
      if (!soldOut) e.currentTarget.style.transform = 'translateY(-2px)';
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      aspectRatio: '1 / 1',
      borderRadius: 'var(--radius-md)',
      background: image ? `url(${image}) center/cover` : bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }
  }, !image && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "croissant",
    size: 40,
    style: {
      color: fg,
      opacity: 0.7
    }
  }), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8,
      height: 22,
      padding: '0 9px',
      display: 'inline-flex',
      alignItems: 'center',
      background: 'var(--brand)',
      color: '#fff',
      fontSize: 11,
      fontWeight: 600,
      borderRadius: 'var(--radius-pill)'
    }
  }, badge), soldOut && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(31,26,23,0.45)',
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "\u0E2B\u0E21\u0E14 \xB7 Sold out"), qtyInCart > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 8,
      right: 8,
      minWidth: 24,
      height: 24,
      padding: '0 6px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--brand)',
      color: '#fff',
      fontSize: 12,
      fontWeight: 700,
      borderRadius: 'var(--radius-pill)',
      boxShadow: 'var(--shadow-sm)',
      fontFamily: 'var(--font-mono)'
    }
  }, qtyInCart)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      padding: '0 2px 2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--weight-semibold) 14px/1.25 var(--font-sans)',
      color: 'var(--text-primary)'
    }
  }, name), nameEn && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-tertiary)'
    }
  }, nameEn), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 4,
      fontFamily: 'var(--font-mono)',
      fontVariantNumeric: 'tabular-nums',
      fontWeight: 600,
      fontSize: 15,
      color: 'var(--text-brand)'
    }
  }, "\u0E3F", Number(price).toFixed(0))));
}
Object.assign(__ds_scope, { ProductTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pos/ProductTile.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/AppShell.jsx
try { (() => {
// AppShell — left nav rail + top bar used across POS screens.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const {
    Icon,
    Avatar
  } = NS;
  function Rail({
    active,
    onNav,
    onLogout
  }) {
    const items = [{
      id: 'pos',
      icon: 'grid',
      label: 'ขายของ'
    }, {
      id: 'history',
      icon: 'clock',
      label: 'ประวัติ'
    }, {
      id: 'settings',
      icon: 'settings',
      label: 'ตั้งค่า'
    }];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 84,
        flex: 'none',
        background: 'var(--surface-card)',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 0',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-mark.svg",
      alt: "POS-Bakery",
      width: "44",
      height: "44",
      style: {
        borderRadius: 12,
        marginBottom: 10
      }
    }), items.map(it => {
      const on = active === it.id;
      return /*#__PURE__*/React.createElement("button", {
        key: it.id,
        onClick: () => onNav && onNav(it.id),
        title: it.label,
        style: {
          width: 60,
          height: 58,
          border: 'none',
          cursor: 'pointer',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          background: on ? 'var(--brand-subtle)' : 'transparent',
          color: on ? 'var(--text-brand)' : 'var(--text-tertiary)',
          transition: 'background var(--dur-fast), color var(--dur-fast)'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: it.icon,
        size: 23
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          fontWeight: 600
        }
      }, it.label));
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement("button", {
      onClick: onLogout,
      title: "\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A",
      style: {
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        padding: 4
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: window.POS_DATA.seller.name,
      size: 40
    })));
  }
  function TopBar({
    title,
    subtitle,
    right
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: 68,
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 24px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--surface-card)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--weight-semibold) 22px/1.1 var(--font-display)',
        color: 'var(--text-primary)'
      }
    }, title), subtitle && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--text-tertiary)',
        marginTop: 2
      }
    }, subtitle)), right);
  }
  window.Rail = Rail;
  window.TopBar = TopBar;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/HistoryScreen.jsx
try { (() => {
// HistoryScreen — today's saved orders + summary stats.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const {
    Icon,
    Badge,
    Card
  } = NS;
  function Stat({
    label,
    value,
    icon,
    tone
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '16px 18px',
        boxShadow: 'var(--shadow-xs)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color: tone,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 20
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: 'var(--text-tertiary)',
        fontWeight: 500
      }
    }, label)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontWeight: 700,
        fontSize: 26,
        color: 'var(--text-primary)'
      }
    }, value));
  }
  function HistoryScreen({
    orders
  }) {
    const total = orders.reduce((s, o) => s + o.total, 0);
    const cash = orders.filter(o => o.method === 'cash').reduce((s, o) => s + o.total, 0);
    const transfer = total - cash;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflowY: 'auto',
        background: 'var(--surface-canvas)',
        padding: '24px 28px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        marginBottom: 22
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      label: "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49 \xB7 Sales",
      value: `฿${total}`,
      icon: "chart",
      tone: "var(--brand)"
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "\u0E08\u0E33\u0E19\u0E27\u0E19\u0E1A\u0E34\u0E25 \xB7 Orders",
      value: orders.length,
      icon: "receipt",
      tone: "var(--caramel-500)"
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "\u0E40\u0E07\u0E34\u0E19\u0E2A\u0E14 \xB7 Cash",
      value: `฿${cash}`,
      icon: "cash",
      tone: "var(--success)"
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "\u0E42\u0E2D\u0E19 \xB7 Transfer",
      value: `฿${transfer}`,
      icon: "qr",
      tone: "var(--info)"
    })), /*#__PURE__*/React.createElement(Card, {
      padding: 0,
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '120px 1fr 120px 120px',
        padding: '12px 20px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--surface-sunken)',
        font: 'var(--overline)',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        color: 'var(--text-tertiary)'
      }
    }, /*#__PURE__*/React.createElement("span", null, "\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C"), /*#__PURE__*/React.createElement("span", null, "\u0E40\u0E27\u0E25\u0E32 \xB7 \u0E08\u0E33\u0E19\u0E27\u0E19"), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: 'center'
      }
    }, "\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E32\u0E07"), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: 'right'
      }
    }, "\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21")), orders.map(o => /*#__PURE__*/React.createElement("div", {
      key: o.id,
      style: {
        display: 'grid',
        gridTemplateColumns: '120px 1fr 120px 120px',
        alignItems: 'center',
        padding: '14px 20px',
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        color: 'var(--text-primary)'
      }
    }, "#", o.id), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        color: 'var(--text-secondary)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "clock",
      size: 14,
      style: {
        display: 'inline',
        verticalAlign: '-2px',
        marginRight: 6,
        color: 'var(--text-tertiary)'
      }
    }), o.time, " \xB7 ", o.items, " \u0E0A\u0E34\u0E49\u0E19"), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: o.method === 'cash' ? 'success' : 'info'
    }, o.method === 'cash' ? 'เงินสด' : 'โอน/QR')), /*#__PURE__*/React.createElement("span", {
      style: {
        textAlign: 'right',
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontWeight: 600,
        fontSize: 15,
        color: 'var(--text-primary)'
      }
    }, "\u0E3F", o.total)))));
  }
  window.HistoryScreen = HistoryScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/HistoryScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/LoginScreen.jsx
try { (() => {
// LoginScreen — seller PIN entry. Uses DS Keypad, Button, Icon.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const {
    Keypad,
    Button,
    Icon
  } = NS;
  function LoginScreen({
    onLogin
  }) {
    const seller = window.POS_DATA.seller;
    const [pin, setPin] = React.useState('');
    const dots = [0, 1, 2, 3];
    const press = d => setPin(p => p.length < 4 ? p + d[0] : p);
    const submit = () => onLogin && onLogin();
    React.useEffect(() => {
      if (pin.length === 4) {
        const t = setTimeout(submit, 280);
        return () => clearTimeout(t);
      }
    }, [pin]);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--surface-canvas)',
        padding: 24,
        backgroundImage: 'radial-gradient(120% 80% at 50% -10%, var(--rasp-50) 0%, transparent 55%)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 'min(380px, 100%)',
        background: 'var(--surface-card)',
        borderRadius: 'var(--radius-2xl)',
        boxShadow: 'var(--shadow-xl)',
        border: '1px solid var(--border-subtle)',
        padding: '34px 30px 28px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-mark.svg",
      alt: "",
      width: "58",
      height: "58",
      style: {
        boxShadow: 'var(--shadow-brand)',
        borderRadius: 16,
        marginBottom: 16
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--font-h2)',
        color: 'var(--text-primary)'
      }
    }, "POS", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--brand)'
      }
    }, "\xB7"), "Bakery"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--text-tertiary)',
        marginTop: 4,
        marginBottom: 22
      }
    }, "\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35 ", seller.name, " \xB7 \u0E43\u0E2A\u0E48 PIN \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        justifyContent: 'center',
        marginBottom: 24
      }
    }, dots.map(i => /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        width: 14,
        height: 14,
        borderRadius: '50%',
        background: i < pin.length ? 'var(--brand)' : 'transparent',
        border: `2px solid ${i < pin.length ? 'var(--brand)' : 'var(--border-strong)'}`,
        transition: 'background var(--dur-fast), border-color var(--dur-fast)'
      }
    }))), /*#__PURE__*/React.createElement(Keypad, {
      onPress: d => press(d),
      onBackspace: () => setPin(p => p.slice(0, -1))
    }), /*#__PURE__*/React.createElement("button", {
      onClick: submit,
      style: {
        marginTop: 18,
        width: '100%',
        height: 48,
        border: 'none',
        cursor: 'pointer',
        background: 'transparent',
        color: 'var(--text-tertiary)',
        fontSize: 13,
        fontFamily: 'var(--font-sans)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6
      }
    }, "\u0E02\u0E49\u0E32\u0E21\u0E44\u0E1B\u0E01\u0E48\u0E2D\u0E19 \xB7 skip demo ", /*#__PURE__*/React.createElement(Icon, {
      name: "chevron-right",
      size: 16
    }))));
  }
  window.LoginScreen = LoginScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/LoginScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/PaymentScreen.jsx
try { (() => {
// PaymentScreen — cash (keypad + change) or transfer/QR. Calls onComplete().
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const {
    PaymentOption,
    Keypad,
    Button,
    Icon,
    IconButton
  } = NS;

  // Deterministic faux PromptPay QR (placeholder, not scannable)
  function FauxQR({
    size = 188
  }) {
    const n = 25;
    const cells = [];
    let seed = 7;
    const rnd = () => {
      seed = seed * 1103515245 + 12345 & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    const finder = (r, c) => r < 7 && c < 7 || r < 7 && c >= n - 7 || r >= n - 7 && c < 7;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      let on;
      if (finder(r, c)) {
        const inEye = (rr, cc, br, bc) => rr >= br && rr < br + 7 && cc >= bc && cc < bc + 7;
        const ring = (rr, cc, br, bc) => rr === br || rr === br + 6 || cc === bc || cc === bc + 6;
        const core = (rr, cc, br, bc) => rr >= br + 2 && rr <= br + 4 && cc >= bc + 2 && cc <= bc + 4;
        const br = r < 7 ? 0 : n - 7,
          bc = c < 7 ? 0 : n - 7;
        on = ring(r, c, br, bc) || core(r, c, br, bc);
      } else {
        on = rnd() > 0.55;
      }
      cells.push(on);
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: size,
        height: size,
        display: 'grid',
        gridTemplateColumns: `repeat(${n}, 1fr)`,
        background: '#fff',
        padding: 8,
        borderRadius: 8
      }
    }, cells.map((on, i) => /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        background: on ? '#1F1A17' : 'transparent'
      }
    })));
  }
  function PaymentScreen({
    total,
    onComplete,
    onBack
  }) {
    const [method, setMethod] = React.useState('cash');
    const [tendered, setTendered] = React.useState('');
    const cash = parseInt(tendered || '0', 10);
    const change = cash - total;
    const canCash = cash >= total;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        background: 'var(--surface-canvas)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 360,
        flex: 'none',
        borderRight: '1px solid var(--border-subtle)',
        background: 'var(--surface-card)',
        padding: '22px 24px',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: onBack,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: 'none',
        background: 'transparent',
        color: 'var(--text-secondary)',
        cursor: 'pointer',
        fontSize: 14,
        fontFamily: 'var(--font-sans)',
        padding: 0,
        marginBottom: 22
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 18
    }), " \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E41\u0E01\u0E49\u0E44\u0E02"), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--overline)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: 'var(--text-tertiary)'
      }
    }, "\u0E22\u0E2D\u0E14\u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E0A\u0E33\u0E23\u0E30"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 56,
        lineHeight: 1.1,
        color: 'var(--text-primary)',
        marginTop: 4
      }
    }, "\u0E3F", total), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(PaymentOption, {
      method: "cash",
      title: "\u0E40\u0E07\u0E34\u0E19\u0E2A\u0E14",
      subtitle: "Cash",
      selected: method === 'cash',
      onClick: () => setMethod('cash')
    }), /*#__PURE__*/React.createElement(PaymentOption, {
      method: "transfer",
      title: "\u0E42\u0E2D\u0E19 / QR",
      subtitle: "PromptPay",
      selected: method === 'transfer',
      onClick: () => setMethod('transfer')
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        padding: '28px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, method === 'cash' ? /*#__PURE__*/React.createElement("div", {
      style: {
        width: 'min(340px, 100%)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        color: 'var(--text-secondary)'
      }
    }, "\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19\u0E21\u0E32 \xB7 Tendered"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontSize: 26,
        fontWeight: 600,
        color: 'var(--text-primary)'
      }
    }, "\u0E3F", cash)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 16px',
        marginBottom: 16,
        borderRadius: 'var(--radius-md)',
        background: canCash ? 'var(--success-subtle)' : 'var(--surface-sunken)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 500,
        color: canCash ? 'var(--success-hover)' : 'var(--text-tertiary)'
      }
    }, "\u0E40\u0E07\u0E34\u0E19\u0E17\u0E2D\u0E19 \xB7 Change"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontSize: 22,
        fontWeight: 700,
        color: canCash ? 'var(--success)' : 'var(--text-tertiary)'
      }
    }, "\u0E3F", canCash ? change : 0)), /*#__PURE__*/React.createElement(Keypad, {
      onPress: d => setTendered(t => t.length < 7 ? t === '0' ? d : t + d : t),
      onBackspace: () => setTendered(t => t.slice(0, -1)),
      onClear: () => setTendered(''),
      onQuick: amt => setTendered(String(amt)),
      quickCash: [total, 100, 500, 1000].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3)
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "success",
      size: "lg",
      fullWidth: true,
      disabled: !canCash,
      style: {
        marginTop: 14
      },
      onClick: () => onComplete({
        method: 'cash',
        tendered: cash,
        change
      }),
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 20,
        strokeWidth: 2.5
      })
    }, "\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19 \xB7 Confirm")) : /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--surface-card)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-xl)',
        padding: 22,
        boxShadow: 'var(--shadow-md)',
        display: 'inline-block'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginBottom: 14,
        color: 'var(--info)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "qr",
      size: 20
    }), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        fontSize: 15
      }
    }, "\u0E2A\u0E41\u0E01\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E08\u0E48\u0E32\u0E22 \xB7 PromptPay")), /*#__PURE__*/React.createElement(FauxQR, {
      size: 200
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14,
        fontFamily: 'var(--font-mono)',
        fontWeight: 700,
        fontSize: 24,
        color: 'var(--text-primary)'
      }
    }, "\u0E3F", total, ".00"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: 'var(--text-tertiary)',
        marginTop: 2
      }
    }, "POS\xB7Bakery \xB7 \u0E02\u0E19\u0E21\u0E2D\u0E1A\u0E2A\u0E14\u0E43\u0E2B\u0E21\u0E48")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 22
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "info",
      size: "lg",
      onClick: () => onComplete({
        method: 'transfer',
        tendered: total,
        change: 0
      }),
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 20,
        strokeWidth: 2.5
      })
    }, "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E42\u0E2D\u0E19\u0E41\u0E25\u0E49\u0E27 \xB7 Mark as paid")))));
  }
  window.PaymentScreen = PaymentScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/PaymentScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/PosScreen.jsx
try { (() => {
// PosScreen — menu grid + live cart. The core "เลือกขนม → ใส่ตะกร้า → คิดเงิน" view.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const {
    ProductTile,
    CartLine,
    CategoryPill,
    Input,
    Icon,
    Button,
    IconButton,
    Badge
  } = NS;
  function PosScreen({
    cart,
    onAdd,
    onQty,
    onRemove,
    onClear,
    onCheckout,
    dark,
    onToggleTheme
  }) {
    const {
      categories,
      products
    } = window.POS_DATA;
    const [cat, setCat] = React.useState('all');
    const [q, setQ] = React.useState('');
    const counts = React.useMemo(() => {
      const m = {
        all: products.length
      };
      products.forEach(p => {
        m[p.cat] = (m[p.cat] || 0) + 1;
      });
      return m;
    }, []);
    const visible = products.filter(p => (cat === 'all' || p.cat === cat) && (q === '' || (p.name + p.nameEn).toLowerCase().includes(q.toLowerCase())));
    const qtyOf = id => {
      const l = cart.find(c => c.id === id);
      return l ? l.qty : 0;
    };
    const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0);
    const count = cart.reduce((s, l) => s + l.qty, 0);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        display: 'flex',
        background: 'var(--surface-canvas)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 68,
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '0 22px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--surface-card)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        maxWidth: 360
      }
    }, /*#__PURE__*/React.createElement(Input, {
      value: q,
      onChange: e => setQ(e.target.value),
      placeholder: "\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E02\u0E19\u0E21 \xB7 Search\u2026",
      prefix: /*#__PURE__*/React.createElement(Icon, {
        name: "search",
        size: 18
      }),
      size: "md"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement(IconButton, {
      name: dark ? 'sun' : 'moon',
      label: "theme",
      variant: "soft",
      onClick: onToggleTheme
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '16px 22px 6px',
        display: 'flex',
        gap: 8,
        overflowX: 'auto',
        flex: 'none'
      }
    }, categories.map(c => /*#__PURE__*/React.createElement(CategoryPill, {
      key: c.id,
      label: c.label,
      count: counts[c.id] || 0,
      active: cat === c.id,
      onClick: () => setCat(c.id)
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflowY: 'auto',
        padding: '12px 22px 22px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: 14
      }
    }, visible.map(p => /*#__PURE__*/React.createElement(ProductTile, {
      key: p.id,
      name: p.name,
      nameEn: p.nameEn,
      price: p.price,
      badge: p.badge,
      soldOut: p.soldOut,
      tintIndex: p.tint,
      qtyInCart: qtyOf(p.id),
      onAdd: () => onAdd(p)
    }))))), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 384,
        flex: 'none',
        borderLeft: '1px solid var(--border-subtle)',
        background: 'var(--surface-card)',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '20px 20px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "bag",
      size: 22,
      style: {
        color: 'var(--text-secondary)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--weight-semibold) 18px/1 var(--font-sans)',
        color: 'var(--text-primary)'
      }
    }, "\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32"), count > 0 && /*#__PURE__*/React.createElement(Badge, {
      tone: "brand",
      variant: "solid"
    }, count), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), cart.length > 0 && /*#__PURE__*/React.createElement("button", {
      onClick: onClear,
      style: {
        border: 'none',
        background: 'transparent',
        color: 'var(--text-tertiary)',
        fontSize: 13,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)'
      }
    }, "\u0E25\u0E49\u0E32\u0E07")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflowY: 'auto',
        padding: '4px 20px'
      }
    }, cart.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-tertiary)',
        gap: 10,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "bag",
      size: 40,
      style: {
        opacity: 0.4
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14
      }
    }, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", /*#__PURE__*/React.createElement("br", null), "\u0E41\u0E15\u0E30\u0E17\u0E35\u0E48\u0E02\u0E19\u0E21\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E25\u0E07\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32")) : cart.map(l => /*#__PURE__*/React.createElement(CartLine, {
      key: l.id,
      name: l.name,
      price: l.price,
      qty: l.qty,
      onQty: n => onQty(l.id, n),
      onRemove: () => onRemove(l.id)
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '16px 20px 20px',
        borderTop: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement(Row, {
      k: "\u0E23\u0E27\u0E21\u0E22\u0E48\u0E2D\u0E22 \xB7 Subtotal",
      v: subtotal
    }), /*#__PURE__*/React.createElement(Row, {
      k: "\u0E2A\u0E48\u0E27\u0E19\u0E25\u0E14 \xB7 Discount",
      v: 0,
      muted: true
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginTop: 10,
        paddingTop: 12,
        borderTop: '1.5px solid var(--border-default)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--weight-semibold) 16px/1 var(--font-sans)',
        color: 'var(--text-primary)'
      }
    }, "\u0E22\u0E2D\u0E14\u0E2A\u0E38\u0E17\u0E18\u0E34 \xB7 Total"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontWeight: 700,
        fontSize: 28,
        color: 'var(--text-brand)'
      }
    }, "\u0E3F", subtotal)), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      fullWidth: true,
      disabled: cart.length === 0,
      onClick: onCheckout,
      style: {
        marginTop: 14
      },
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "wallet",
        size: 20
      })
    }, "\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19 \xB7 Charge \u0E3F", subtotal))));
  }
  function Row({
    k,
    v,
    muted
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '3px 0'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        color: 'var(--text-secondary)'
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontSize: 14,
        color: muted ? 'var(--text-tertiary)' : 'var(--text-primary)'
      }
    }, "\u0E3F", v));
  }
  window.PosScreen = PosScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/PosScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/ReceiptScreen.jsx
try { (() => {
// ReceiptScreen — success state after a saved order. Overlay with receipt + actions.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const {
    Button,
    Icon
  } = NS;
  function ReceiptScreen({
    order,
    onNew
  }) {
    const {
      id,
      items,
      total,
      payment
    } = order;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        zIndex: 50,
        background: 'var(--surface-overlay)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        animation: 'pb-fade var(--dur-base) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("style", null, '@keyframes pb-fade{from{opacity:0}to{opacity:1}}@keyframes pb-pop{from{opacity:0;transform:translateY(14px) scale(0.98)}to{opacity:1;transform:none}}@keyframes pb-check{from{transform:scale(0)}to{transform:scale(1)}}'), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 'min(380px, 100%)',
        background: 'var(--surface-card)',
        borderRadius: 'var(--radius-2xl)',
        boxShadow: 'var(--shadow-xl)',
        overflow: 'hidden',
        animation: 'pb-pop var(--dur-slow) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '30px 28px 22px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 64,
        height: 64,
        borderRadius: '50%',
        background: 'var(--success-subtle)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
        animation: 'pb-check var(--dur-slow) var(--ease-spring)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 34,
      strokeWidth: 2.5,
      style: {
        color: 'var(--success)'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--font-h2)',
        color: 'var(--text-primary)'
      }
    }, "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E41\u0E25\u0E49\u0E27"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--text-tertiary)',
        marginTop: 4
      }
    }, "Order saved \xB7 #", id)), /*#__PURE__*/React.createElement("div", {
      style: {
        margin: '0 24px',
        padding: '18px 0',
        borderTop: '1px dashed var(--border-strong)',
        borderBottom: '1px dashed var(--border-strong)'
      }
    }, items.map(l => /*#__PURE__*/React.createElement("div", {
      key: l.id,
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '4px 0',
        fontSize: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-secondary)'
      }
    }, l.name, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-tertiary)'
      }
    }, "\xD7", l.qty)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        color: 'var(--text-primary)'
      }
    }, "\u0E3F", l.price * l.qty)))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '16px 24px 8px'
      }
    }, /*#__PURE__*/React.createElement(Line, {
      k: "\u0E22\u0E2D\u0E14\u0E2A\u0E38\u0E17\u0E18\u0E34 \xB7 Total",
      v: `฿${total}`,
      strong: true
    }), /*#__PURE__*/React.createElement(Line, {
      k: payment.method === 'cash' ? 'รับเงิน · Cash' : 'โอน · Transfer',
      v: `฿${payment.tendered}`
    }), payment.method === 'cash' && /*#__PURE__*/React.createElement(Line, {
      k: "\u0E40\u0E07\u0E34\u0E19\u0E17\u0E2D\u0E19 \xB7 Change",
      v: `฿${payment.change}`,
      accent: true
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        padding: '12px 24px 24px'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "printer",
        size: 18
      }),
      style: {
        flex: 1
      }
    }, "\u0E1E\u0E34\u0E21\u0E1E\u0E4C"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: onNew,
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 18
      }),
      style: {
        flex: 2
      }
    }, "\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E43\u0E2B\u0E21\u0E48"))));
  }
  function Line({
    k,
    v,
    strong,
    accent
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '4px 0'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: strong ? 15 : 14,
        fontWeight: strong ? 600 : 400,
        color: strong ? 'var(--text-primary)' : 'var(--text-secondary)'
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontWeight: strong || accent ? 700 : 500,
        fontSize: strong ? 16 : 14,
        color: accent ? 'var(--success)' : 'var(--text-primary)'
      }
    }, v));
  }
  window.ReceiptScreen = ReceiptScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/ReceiptScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/SettingsScreen.jsx
try { (() => {
// SettingsScreen — appearance toggles + product/price management ("ตั้งค่าสินค้า/ราคา").
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const {
    Switch,
    Card,
    Icon,
    IconButton,
    Badge,
    Button
  } = NS;
  function SettingsScreen({
    dark,
    onToggleTheme
  }) {
    const [soldOut, setSoldOut] = React.useState(true);
    const products = window.POS_DATA.products;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflowY: 'auto',
        background: 'var(--surface-canvas)',
        padding: '24px 28px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '300px 1fr',
        gap: 20,
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement(Card, {
      padding: 0,
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '14px 18px',
        borderBottom: '1px solid var(--border-subtle)',
        font: 'var(--weight-semibold) 15px/1 var(--font-sans)',
        color: 'var(--text-primary)'
      }
    }, "\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25 \xB7 Appearance"), /*#__PURE__*/React.createElement(Row, {
      label: "\u0E42\u0E2B\u0E21\u0E14\u0E21\u0E37\u0E14 \xB7 Dark mode"
    }, /*#__PURE__*/React.createElement(Switch, {
      checked: dark,
      onChange: onToggleTheme
    })), /*#__PURE__*/React.createElement(Row, {
      label: "\u0E41\u0E2A\u0E14\u0E07\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E2B\u0E21\u0E14 \xB7 Show sold-out"
    }, /*#__PURE__*/React.createElement(Switch, {
      checked: soldOut,
      onChange: setSoldOut
    })), /*#__PURE__*/React.createElement(Row, {
      label: "\u0E20\u0E32\u0E29\u0E32 \xB7 Language"
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: 'var(--text-secondary)'
      }
    }, "\u0E44\u0E17\u0E22 / EN"))), /*#__PURE__*/React.createElement(Card, {
      padding: 0,
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        padding: '14px 18px',
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        font: 'var(--weight-semibold) 15px/1 var(--font-sans)',
        color: 'var(--text-primary)'
      }
    }, "\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E41\u0E25\u0E30\u0E23\u0E32\u0E04\u0E32 \xB7 Products & prices"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "secondary",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 16
      })
    }, "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32")), products.slice(0, 7).map(p => /*#__PURE__*/React.createElement("div", {
      key: p.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '11px 18px',
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--weight-medium) 14px/1.3 var(--font-sans)',
        color: 'var(--text-primary)'
      }
    }, p.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: 'var(--text-tertiary)',
        marginLeft: 8
      }
    }, p.nameEn)), p.soldOut && /*#__PURE__*/React.createElement(Badge, {
      tone: "danger"
    }, "\u0E2B\u0E21\u0E14"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontVariantNumeric: 'tabular-nums',
        fontWeight: 600,
        color: 'var(--text-primary)',
        minWidth: 54,
        textAlign: 'right'
      }
    }, "\u0E3F", p.price), /*#__PURE__*/React.createElement(IconButton, {
      name: "edit",
      label: "\u0E41\u0E01\u0E49\u0E44\u0E02",
      size: "sm",
      variant: "ghost"
    }))))));
  }
  function Row({
    label,
    children
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        padding: '13px 18px',
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 14,
        color: 'var(--text-secondary)'
      }
    }, label), children);
  }
  window.SettingsScreen = SettingsScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/SettingsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pos/data.js
try { (() => {
// POS-Bakery — demo catalog (fake data for the UI kit)
window.POS_DATA = {
  seller: {
    name: 'มะลิ ใจดี',
    nameEn: 'Mali Jaidee',
    role: 'พนักงานขาย'
  },
  categories: [{
    id: 'all',
    label: 'ทั้งหมด',
    labelEn: 'All'
  }, {
    id: 'cake',
    label: 'เค้ก',
    labelEn: 'Cakes'
  }, {
    id: 'pastry',
    label: 'เพสตรี้',
    labelEn: 'Pastry'
  }, {
    id: 'cookie',
    label: 'คุกกี้',
    labelEn: 'Cookies'
  }, {
    id: 'bread',
    label: 'ขนมปัง',
    labelEn: 'Bread'
  }, {
    id: 'drink',
    label: 'เครื่องดื่ม',
    labelEn: 'Drinks'
  }],
  products: [{
    id: 'p1',
    cat: 'cake',
    name: 'เค้กส้มยูซุ',
    nameEn: 'Yuzu Cake',
    price: 85,
    badge: 'ขายดี',
    tint: 0
  }, {
    id: 'p2',
    cat: 'cake',
    name: 'ช็อกโกแลตลาวา',
    nameEn: 'Chocolate Lava',
    price: 95,
    tint: 1
  }, {
    id: 'p3',
    cat: 'cake',
    name: 'ชีสเค้กญี่ปุ่น',
    nameEn: 'Japanese Cheesecake',
    price: 75,
    tint: 2
  }, {
    id: 'p4',
    cat: 'cake',
    name: 'เรดเวลเวท',
    nameEn: 'Red Velvet',
    price: 90,
    tint: 0
  }, {
    id: 'p5',
    cat: 'pastry',
    name: 'ครัวซองต์เนย',
    nameEn: 'Butter Croissant',
    price: 55,
    badge: 'ใหม่',
    tint: 1
  }, {
    id: 'p6',
    cat: 'pastry',
    name: 'แพนโอโชโกลาต์',
    nameEn: 'Pain au Chocolat',
    price: 60,
    tint: 1
  }, {
    id: 'p7',
    cat: 'pastry',
    name: 'เดนิชบลูเบอร์รี',
    nameEn: 'Blueberry Danish',
    price: 58,
    tint: 3
  }, {
    id: 'p8',
    cat: 'pastry',
    name: 'อบเชยโรล',
    nameEn: 'Cinnamon Roll',
    price: 52,
    tint: 1
  }, {
    id: 'p9',
    cat: 'cookie',
    name: 'คุกกี้ช็อกชิป',
    nameEn: 'Choc Chip Cookie',
    price: 35,
    tint: 1
  }, {
    id: 'p10',
    cat: 'cookie',
    name: 'มาการองรวม',
    nameEn: 'Macaron (mixed)',
    price: 45,
    badge: 'ขายดี',
    tint: 0
  }, {
    id: 'p11',
    cat: 'cookie',
    name: 'บราวนี่ฟัดจ์',
    nameEn: 'Fudge Brownie',
    price: 42,
    tint: 1,
    soldOut: true
  }, {
    id: 'p12',
    cat: 'cookie',
    name: 'ชอร์ตเบรด',
    nameEn: 'Shortbread',
    price: 30,
    tint: 2
  }, {
    id: 'p13',
    cat: 'bread',
    name: 'ซาวร์โดว์',
    nameEn: 'Sourdough Loaf',
    price: 70,
    tint: 1
  }, {
    id: 'p14',
    cat: 'bread',
    name: 'บริยอช',
    nameEn: 'Brioche',
    price: 48,
    tint: 0
  }, {
    id: 'p15',
    cat: 'drink',
    name: 'อเมริกาโน่เย็น',
    nameEn: 'Iced Americano',
    price: 50,
    tint: 2
  }, {
    id: 'p16',
    cat: 'drink',
    name: 'มัทฉะลาเต้',
    nameEn: 'Matcha Latte',
    price: 65,
    badge: 'ขายดี',
    tint: 2
  }],
  // Today's saved orders (history)
  history: [{
    id: 1042,
    time: '14:31',
    items: 3,
    total: 245,
    method: 'cash'
  }, {
    id: 1041,
    time: '14:08',
    items: 1,
    total: 95,
    method: 'transfer'
  }, {
    id: 1040,
    time: '13:52',
    items: 5,
    total: 410,
    method: 'cash'
  }, {
    id: 1039,
    time: '13:30',
    items: 2,
    total: 120,
    method: 'transfer'
  }, {
    id: 1038,
    time: '13:11',
    items: 4,
    total: 288,
    method: 'cash'
  }, {
    id: 1037,
    time: '12:46',
    items: 2,
    total: 150,
    method: 'cash'
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pos/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.QuantityStepper = __ds_scope.QuantityStepper;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.CartLine = __ds_scope.CartLine;

__ds_ns.CategoryPill = __ds_scope.CategoryPill;

__ds_ns.Keypad = __ds_scope.Keypad;

__ds_ns.PaymentOption = __ds_scope.PaymentOption;

__ds_ns.ProductTile = __ds_scope.ProductTile;

})();
