// HistoryScreen — today's saved orders + summary stats.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const { Icon, Badge, Card } = NS;

  function Stat({ label, value, icon, tone }) {
    return (
      <div style={{ flex: 1, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '16px 18px', boxShadow: 'var(--shadow-xs)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: tone, marginBottom: 8 }}>
          <Icon name={icon} size={20} />
          <span style={{ fontSize: 13, color: 'var(--text-tertiary)', fontWeight: 500 }}>{label}</span>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontWeight: 700, fontSize: 26, color: 'var(--text-primary)' }}>{value}</div>
      </div>
    );
  }

  function HistoryScreen({ orders }) {
    const total = orders.reduce((s, o) => s + o.total, 0);
    const cash = orders.filter((o) => o.method === 'cash').reduce((s, o) => s + o.total, 0);
    const transfer = total - cash;

    return (
      <div style={{ flex: 1, overflowY: 'auto', background: 'var(--surface-canvas)', padding: '24px 28px' }}>
        <div style={{ display: 'flex', gap: 14, marginBottom: 22 }}>
          <Stat label="ยอดขายวันนี้ · Sales" value={`฿${total}`} icon="chart" tone="var(--brand)" />
          <Stat label="จำนวนบิล · Orders" value={orders.length} icon="receipt" tone="var(--caramel-500)" />
          <Stat label="เงินสด · Cash" value={`฿${cash}`} icon="cash" tone="var(--success)" />
          <Stat label="โอน · Transfer" value={`฿${transfer}`} icon="qr" tone="var(--info)" />
        </div>

        <Card padding={0} style={{ overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 120px 120px', padding: '12px 20px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-sunken)', font: 'var(--overline)', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-tertiary)' }}>
            <span>ออเดอร์</span><span>เวลา · จำนวน</span><span style={{ textAlign: 'center' }}>ช่องทาง</span><span style={{ textAlign: 'right' }}>ยอดรวม</span>
          </div>
          {orders.map((o) => (
            <div key={o.id} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 120px 120px', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-primary)' }}>#{o.id}</span>
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                <Icon name="clock" size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6, color: 'var(--text-tertiary)' }} />
                {o.time} · {o.items} ชิ้น
              </span>
              <span style={{ textAlign: 'center' }}>
                <Badge tone={o.method === 'cash' ? 'success' : 'info'}>{o.method === 'cash' ? 'เงินสด' : 'โอน/QR'}</Badge>
              </span>
              <span style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}>฿{o.total}</span>
            </div>
          ))}
        </Card>
      </div>
    );
  }

  window.HistoryScreen = HistoryScreen;
})();
