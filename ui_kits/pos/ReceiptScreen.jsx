// ReceiptScreen — success state after a saved order. Overlay with receipt + actions.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const { Button, Icon } = NS;

  function ReceiptScreen({ order, onNew }) {
    const { id, items, total, payment } = order;
    return (
      <div style={{
        position: 'absolute', inset: 0, zIndex: 50, background: 'var(--surface-overlay)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        animation: 'pb-fade var(--dur-base) var(--ease-out)',
      }}>
        <style>{'@keyframes pb-fade{from{opacity:0}to{opacity:1}}@keyframes pb-pop{from{opacity:0;transform:translateY(14px) scale(0.98)}to{opacity:1;transform:none}}@keyframes pb-check{from{transform:scale(0)}to{transform:scale(1)}}'}</style>
        <div style={{ width: 'min(380px, 100%)', background: 'var(--surface-card)', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-xl)', overflow: 'hidden', animation: 'pb-pop var(--dur-slow) var(--ease-out)' }}>
          <div style={{ padding: '30px 28px 22px', textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--success-subtle)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14, animation: 'pb-check var(--dur-slow) var(--ease-spring)' }}>
              <Icon name="check" size={34} strokeWidth={2.5} style={{ color: 'var(--success)' }} />
            </div>
            <div style={{ font: 'var(--font-h2)', color: 'var(--text-primary)' }}>บันทึกออเดอร์แล้ว</div>
            <div style={{ fontSize: 14, color: 'var(--text-tertiary)', marginTop: 4 }}>Order saved · #{id}</div>
          </div>

          {/* Receipt body */}
          <div style={{ margin: '0 24px', padding: '18px 0', borderTop: '1px dashed var(--border-strong)', borderBottom: '1px dashed var(--border-strong)' }}>
            {items.map((l) => (
              <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 14 }}>
                <span style={{ color: 'var(--text-secondary)' }}>{l.name} <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>×{l.qty}</span></span>
                <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', color: 'var(--text-primary)' }}>฿{l.price * l.qty}</span>
              </div>
            ))}
          </div>

          <div style={{ padding: '16px 24px 8px' }}>
            <Line k="ยอดสุทธิ · Total" v={`฿${total}`} strong />
            <Line k={payment.method === 'cash' ? 'รับเงิน · Cash' : 'โอน · Transfer'} v={`฿${payment.tendered}`} />
            {payment.method === 'cash' && <Line k="เงินทอน · Change" v={`฿${payment.change}`} accent />}
          </div>

          <div style={{ display: 'flex', gap: 10, padding: '12px 24px 24px' }}>
            <Button variant="secondary" iconLeft={<Icon name="printer" size={18} />} style={{ flex: 1 }}>พิมพ์</Button>
            <Button variant="primary" onClick={onNew} iconLeft={<Icon name="plus" size={18} />} style={{ flex: 2 }}>ออเดอร์ใหม่</Button>
          </div>
        </div>
      </div>
    );
  }

  function Line({ k, v, strong, accent }) {
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
        <span style={{ fontSize: strong ? 15 : 14, fontWeight: strong ? 600 : 400, color: strong ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{k}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', fontWeight: strong || accent ? 700 : 500, fontSize: strong ? 16 : 14, color: accent ? 'var(--success)' : 'var(--text-primary)' }}>{v}</span>
      </div>
    );
  }

  window.ReceiptScreen = ReceiptScreen;
})();
