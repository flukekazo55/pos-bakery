// AppShell — left nav rail + top bar used across POS screens.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const { Icon, Avatar } = NS;

  function Rail({ active, onNav, onLogout }) {
    const items = [
      { id: 'pos', icon: 'grid', label: 'ขายของ' },
      { id: 'history', icon: 'clock', label: 'ประวัติ' },
      { id: 'settings', icon: 'settings', label: 'ตั้งค่า' },
    ];
    return (
      <div style={{
        width: 84, flex: 'none', background: 'var(--surface-card)', borderRight: '1px solid var(--border-subtle)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 0', gap: 8,
      }}>
        <img src="../../assets/logo-mark.svg" alt="POS-Bakery" width="44" height="44" style={{ borderRadius: 12, marginBottom: 10 }} />
        {items.map((it) => {
          const on = active === it.id;
          return (
            <button key={it.id} onClick={() => onNav && onNav(it.id)} title={it.label}
              style={{
                width: 60, height: 58, border: 'none', cursor: 'pointer', borderRadius: 'var(--radius-md)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
                background: on ? 'var(--brand-subtle)' : 'transparent',
                color: on ? 'var(--text-brand)' : 'var(--text-tertiary)',
                transition: 'background var(--dur-fast), color var(--dur-fast)',
              }}>
              <Icon name={it.icon} size={23} />
              <span style={{ fontSize: 10, fontWeight: 600 }}>{it.label}</span>
            </button>
          );
        })}
        <div style={{ flex: 1 }} />
        <button onClick={onLogout} title="ออกจากระบบ"
          style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 4 }}>
          <Avatar name={window.POS_DATA.seller.name} size={40} />
        </button>
      </div>
    );
  }

  function TopBar({ title, subtitle, right }) {
    return (
      <div style={{
        height: 68, flex: 'none', display: 'flex', alignItems: 'center', gap: 16,
        padding: '0 24px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)',
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: 'var(--weight-semibold) 22px/1.1 var(--font-display)', color: 'var(--text-primary)' }}>{title}</div>
          {subtitle && <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 2 }}>{subtitle}</div>}
        </div>
        {right}
      </div>
    );
  }

  window.Rail = Rail;
  window.TopBar = TopBar;
})();
