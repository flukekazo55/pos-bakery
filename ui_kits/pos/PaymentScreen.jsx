// PaymentScreen — cash (keypad + change) or transfer/QR. Calls onComplete().
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const { PaymentOption, Keypad, Button, Icon, IconButton } = NS;

  // Deterministic faux PromptPay QR (placeholder, not scannable)
  function FauxQR({ size = 188 }) {
    const n = 25;
    const cells = [];
    let seed = 7;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      let on;
      if (finder(r, c)) {
        const inEye = (rr, cc, br, bc) => rr >= br && rr < br + 7 && cc >= bc && cc < bc + 7;
        const ring = (rr, cc, br, bc) => (rr === br || rr === br + 6 || cc === bc || cc === bc + 6);
        const core = (rr, cc, br, bc) => rr >= br + 2 && rr <= br + 4 && cc >= bc + 2 && cc <= bc + 4;
        const br = r < 7 ? 0 : n - 7, bc = c < 7 ? 0 : n - 7;
        on = ring(r, c, br, bc) || core(r, c, br, bc);
      } else { on = rnd() > 0.55; }
      cells.push(on);
    }
    return (
      <div style={{ width: size, height: size, display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, background: '#fff', padding: 8, borderRadius: 8 }}>
        {cells.map((on, i) => <span key={i} style={{ background: on ? '#1F1A17' : 'transparent' }} />)}
      </div>
    );
  }

  function PaymentScreen({ total, onComplete, onBack }) {
    const [method, setMethod] = React.useState('cash');
    const [tendered, setTendered] = React.useState('');
    const cash = parseInt(tendered || '0', 10);
    const change = cash - total;
    const canCash = cash >= total;

    return (
      <div style={{ flex: 1, display: 'flex', background: 'var(--surface-canvas)' }}>
        {/* Summary column */}
        <div style={{ width: 360, flex: 'none', borderRight: '1px solid var(--border-subtle)', background: 'var(--surface-card)', padding: '22px 24px', display: 'flex', flexDirection: 'column' }}>
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, border: 'none', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 14, fontFamily: 'var(--font-sans)', padding: 0, marginBottom: 22 }}>
            <Icon name="arrow-left" size={18} /> กลับไปแก้ไข
          </button>
          <div style={{ font: 'var(--overline)', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-tertiary)' }}>ยอดที่ต้องชำระ</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 56, lineHeight: 1.1, color: 'var(--text-primary)', marginTop: 4 }}>฿{total}</div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <PaymentOption method="cash" title="เงินสด" subtitle="Cash" selected={method === 'cash'} onClick={() => setMethod('cash')} />
            <PaymentOption method="transfer" title="โอน / QR" subtitle="PromptPay" selected={method === 'transfer'} onClick={() => setMethod('transfer')} />
          </div>
        </div>

        {/* Entry column */}
        <div style={{ flex: 1, minWidth: 0, padding: '28px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {method === 'cash' ? (
            <div style={{ width: 'min(340px, 100%)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>รับเงินมา · Tendered</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontSize: 26, fontWeight: 600, color: 'var(--text-primary)' }}>฿{cash}</span>
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', marginBottom: 16,
                borderRadius: 'var(--radius-md)', background: canCash ? 'var(--success-subtle)' : 'var(--surface-sunken)',
              }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: canCash ? 'var(--success-hover)' : 'var(--text-tertiary)' }}>เงินทอน · Change</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontSize: 22, fontWeight: 700, color: canCash ? 'var(--success)' : 'var(--text-tertiary)' }}>฿{canCash ? change : 0}</span>
              </div>
              <Keypad
                onPress={(d) => setTendered((t) => (t.length < 7 ? (t === '0' ? d : t + d) : t))}
                onBackspace={() => setTendered((t) => t.slice(0, -1))}
                onClear={() => setTendered('')}
                onQuick={(amt) => setTendered(String(amt))}
                quickCash={[total, 100, 500, 1000].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3)}
              />
              <Button variant="success" size="lg" fullWidth disabled={!canCash} style={{ marginTop: 14 }}
                onClick={() => onComplete({ method: 'cash', tendered: cash, change })}
                iconLeft={<Icon name="check" size={20} strokeWidth={2.5} />}>
                ยืนยันรับเงิน · Confirm
              </Button>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: 22, boxShadow: 'var(--shadow-md)', display: 'inline-block' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 14, color: 'var(--info)' }}>
                  <Icon name="qr" size={20} /> <span style={{ fontWeight: 600, fontSize: 15 }}>สแกนเพื่อจ่าย · PromptPay</span>
                </div>
                <FauxQR size={200} />
                <div style={{ marginTop: 14, fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 24, color: 'var(--text-primary)' }}>฿{total}.00</div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>POS·Bakery · ขนมอบสดใหม่</div>
              </div>
              <div style={{ marginTop: 22 }}>
                <Button variant="info" size="lg" onClick={() => onComplete({ method: 'transfer', tendered: total, change: 0 })}
                  iconLeft={<Icon name="check" size={20} strokeWidth={2.5} />}>
                  ลูกค้าโอนแล้ว · Mark as paid
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  window.PaymentScreen = PaymentScreen;
})();
