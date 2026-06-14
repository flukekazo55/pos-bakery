// SettingsScreen — appearance toggles + product/price management ("ตั้งค่าสินค้า/ราคา").
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const { Switch, Card, Icon, IconButton, Badge, Button } = NS;

  function SettingsScreen({ dark, onToggleTheme }) {
    const [soldOut, setSoldOut] = React.useState(true);
    const products = window.POS_DATA.products;

    return (
      <div style={{ flex: 1, overflowY: 'auto', background: 'var(--surface-canvas)', padding: '24px 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20, alignItems: 'start' }}>

          {/* Appearance */}
          <Card padding={0} style={{ overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border-subtle)', font: 'var(--weight-semibold) 15px/1 var(--font-sans)', color: 'var(--text-primary)' }}>การแสดงผล · Appearance</div>
            <Row label="โหมดมืด · Dark mode"><Switch checked={dark} onChange={onToggleTheme} /></Row>
            <Row label="แสดงสินค้าหมด · Show sold-out"><Switch checked={soldOut} onChange={setSoldOut} /></Row>
            <Row label="ภาษา · Language"><span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>ไทย / EN</span></Row>
          </Card>

          {/* Product & price management */}
          <Card padding={0} style={{ overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ flex: 1, font: 'var(--weight-semibold) 15px/1 var(--font-sans)', color: 'var(--text-primary)' }}>สินค้าและราคา · Products & prices</span>
              <Button size="sm" variant="secondary" iconLeft={<Icon name="plus" size={16} />}>เพิ่มสินค้า</Button>
            </div>
            {products.slice(0, 7).map((p) => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ font: 'var(--weight-medium) 14px/1.3 var(--font-sans)', color: 'var(--text-primary)' }}>{p.name}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-tertiary)', marginLeft: 8 }}>{p.nameEn}</span>
                </span>
                {p.soldOut && <Badge tone="danger">หมด</Badge>}
                <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: 'var(--text-primary)', minWidth: 54, textAlign: 'right' }}>฿{p.price}</span>
                <IconButton name="edit" label="แก้ไข" size="sm" variant="ghost" />
              </div>
            ))}
          </Card>
        </div>
      </div>
    );
  }

  function Row({ label, children }) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', padding: '13px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
        <span style={{ flex: 1, fontSize: 14, color: 'var(--text-secondary)' }}>{label}</span>
        {children}
      </div>
    );
  }

  window.SettingsScreen = SettingsScreen;
})();
