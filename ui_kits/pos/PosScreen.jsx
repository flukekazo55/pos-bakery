// PosScreen — menu grid + live cart. The core "เลือกขนม → ใส่ตะกร้า → คิดเงิน" view.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const { ProductTile, CartLine, CategoryPill, Input, Icon, Button, IconButton, Badge } = NS;

  function PosScreen({ cart, onAdd, onQty, onRemove, onClear, onCheckout, dark, onToggleTheme }) {
    const { categories, products } = window.POS_DATA;
    const [cat, setCat] = React.useState('all');
    const [q, setQ] = React.useState('');

    const counts = React.useMemo(() => {
      const m = { all: products.length };
      products.forEach((p) => { m[p.cat] = (m[p.cat] || 0) + 1; });
      return m;
    }, []);
    const visible = products.filter((p) =>
      (cat === 'all' || p.cat === cat) &&
      (q === '' || (p.name + p.nameEn).toLowerCase().includes(q.toLowerCase())));
    const qtyOf = (id) => { const l = cart.find((c) => c.id === id); return l ? l.qty : 0; };

    const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0);
    const count = cart.reduce((s, l) => s + l.qty, 0);

    return (
      <div style={{ flex: 1, minWidth: 0, display: 'flex', background: 'var(--surface-canvas)' }}>
        {/* ---- Menu column ---- */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{
            height: 68, flex: 'none', display: 'flex', alignItems: 'center', gap: 14,
            padding: '0 22px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)',
          }}>
            <div style={{ flex: 1, maxWidth: 360 }}>
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ค้นหาขนม · Search…"
                prefix={<Icon name="search" size={18} />} size="md" />
            </div>
            <div style={{ flex: 1 }} />
            <IconButton name={dark ? 'sun' : 'moon'} label="theme" variant="soft" onClick={onToggleTheme} />
          </div>

          <div style={{ padding: '16px 22px 6px', display: 'flex', gap: 8, overflowX: 'auto', flex: 'none' }}>
            {categories.map((c) => (
              <CategoryPill key={c.id} label={c.label} count={counts[c.id] || 0}
                active={cat === c.id} onClick={() => setCat(c.id)} />
            ))}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 22px 22px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 14 }}>
              {visible.map((p) => (
                <ProductTile key={p.id} name={p.name} nameEn={p.nameEn} price={p.price}
                  badge={p.badge} soldOut={p.soldOut} tintIndex={p.tint} qtyInCart={qtyOf(p.id)}
                  onAdd={() => onAdd(p)} />
              ))}
            </div>
          </div>
        </div>

        {/* ---- Cart column ---- */}
        <div style={{
          width: 384, flex: 'none', borderLeft: '1px solid var(--border-subtle)',
          background: 'var(--surface-card)', display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ padding: '20px 20px 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--border-subtle)' }}>
            <Icon name="bag" size={22} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ font: 'var(--weight-semibold) 18px/1 var(--font-sans)', color: 'var(--text-primary)' }}>ตะกร้า</span>
            {count > 0 && <Badge tone="brand" variant="solid">{count}</Badge>}
            <div style={{ flex: 1 }} />
            {cart.length > 0 && (
              <button onClick={onClear} style={{ border: 'none', background: 'transparent', color: 'var(--text-tertiary)', fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>ล้าง</button>
            )}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '4px 20px' }}>
            {cart.length === 0 ? (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)', gap: 10, textAlign: 'center' }}>
                <Icon name="bag" size={40} style={{ opacity: 0.4 }} />
                <div style={{ fontSize: 14 }}>ยังไม่มีรายการ<br/>แตะที่ขนมเพื่อเพิ่มลงตะกร้า</div>
              </div>
            ) : cart.map((l) => (
              <CartLine key={l.id} name={l.name} price={l.price} qty={l.qty}
                onQty={(n) => onQty(l.id, n)} onRemove={() => onRemove(l.id)} />
            ))}
          </div>

          {/* Summary */}
          <div style={{ padding: '16px 20px 20px', borderTop: '1px solid var(--border-subtle)' }}>
            <Row k="รวมย่อย · Subtotal" v={subtotal} />
            <Row k="ส่วนลด · Discount" v={0} muted />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 10, paddingTop: 12, borderTop: '1.5px solid var(--border-default)' }}>
              <span style={{ font: 'var(--weight-semibold) 16px/1 var(--font-sans)', color: 'var(--text-primary)' }}>ยอดสุทธิ · Total</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontWeight: 700, fontSize: 28, color: 'var(--text-brand)' }}>฿{subtotal}</span>
            </div>
            <Button variant="primary" size="lg" fullWidth disabled={cart.length === 0}
              onClick={onCheckout} style={{ marginTop: 14 }}
              iconLeft={<Icon name="wallet" size={20} />}>
              รับชำระเงิน · Charge ฿{subtotal}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  function Row({ k, v, muted }) {
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
        <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{k}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontSize: 14, color: muted ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>฿{v}</span>
      </div>
    );
  }

  window.PosScreen = PosScreen;
})();
