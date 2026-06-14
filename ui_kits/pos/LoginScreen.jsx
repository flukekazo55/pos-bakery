// LoginScreen — seller PIN entry. Uses DS Keypad, Button, Icon.
(function () {
  const NS = window.POSBakeryDesignSystem_63c9c4;
  const { Keypad, Button, Icon } = NS;

  function LoginScreen({ onLogin }) {
    const seller = window.POS_DATA.seller;
    const [pin, setPin] = React.useState('');
    const dots = [0, 1, 2, 3];
    const press = (d) => setPin((p) => (p.length < 4 ? p + d[0] : p));
    const submit = () => onLogin && onLogin();
    React.useEffect(() => { if (pin.length === 4) { const t = setTimeout(submit, 280); return () => clearTimeout(t); } }, [pin]);

    return (
      <div style={{
        height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--surface-canvas)', padding: 24,
        backgroundImage: 'radial-gradient(120% 80% at 50% -10%, var(--rasp-50) 0%, transparent 55%)',
      }}>
        <div style={{
          width: 'min(380px, 100%)', background: 'var(--surface-card)', borderRadius: 'var(--radius-2xl)',
          boxShadow: 'var(--shadow-xl)', border: '1px solid var(--border-subtle)', padding: '34px 30px 28px',
          textAlign: 'center',
        }}>
          <img src="../../assets/logo-mark.svg" alt="" width="58" height="58" style={{ boxShadow: 'var(--shadow-brand)', borderRadius: 16, marginBottom: 16 }} />
          <div style={{ font: 'var(--font-h2)', color: 'var(--text-primary)' }}>POS<span style={{ color: 'var(--brand)' }}>·</span>Bakery</div>
          <div style={{ fontSize: 14, color: 'var(--text-tertiary)', marginTop: 4, marginBottom: 22 }}>
            สวัสดี {seller.name} · ใส่ PIN เพื่อเข้าสู่ระบบ
          </div>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 24 }}>
            {dots.map((i) => (
              <span key={i} style={{
                width: 14, height: 14, borderRadius: '50%',
                background: i < pin.length ? 'var(--brand)' : 'transparent',
                border: `2px solid ${i < pin.length ? 'var(--brand)' : 'var(--border-strong)'}`,
                transition: 'background var(--dur-fast), border-color var(--dur-fast)',
              }} />
            ))}
          </div>

          <Keypad
            onPress={(d) => press(d)}
            onBackspace={() => setPin((p) => p.slice(0, -1))}
          />

          <button onClick={submit} style={{
            marginTop: 18, width: '100%', height: 48, border: 'none', cursor: 'pointer',
            background: 'transparent', color: 'var(--text-tertiary)', fontSize: 13, fontFamily: 'var(--font-sans)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            ข้ามไปก่อน · skip demo <Icon name="chevron-right" size={16} />
          </button>
        </div>
      </div>
    );
  }

  window.LoginScreen = LoginScreen;
})();
