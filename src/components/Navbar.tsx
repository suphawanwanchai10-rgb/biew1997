import type { FC } from 'react';

interface NavbarProps {
  userEmail: string | null;
  cartCount?: number;
  totalSpent?: number;
  onResetCart?: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export const Navbar: FC<NavbarProps> = ({
  userEmail,
  cartCount = 0,
  totalSpent = 0,
  onResetCart,
  onOpenLogin,
  onLogout
}) => {
  return (
    <header
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e0e7ff',
        padding: '12px 24px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '1.6rem' }}>🏬</span>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.2rem', color: '#312e81' }}>Campus Shop 2026</h1>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            24-40901-2103 • นางสาวศุภาวรรณ บุดดีคำ (69409010904)
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#eef2ff',
            padding: '6px 12px',
            borderRadius: '8px',
            border: '1px solid #c7d2fe',
            fontSize: '0.85rem',
            color: '#1e1b4b'
          }}
        >
          <span>
            🛒 <strong>{cartCount}</strong> ชิ้น |{' '}
            <strong>฿{totalSpent.toLocaleString('th-TH')}</strong>
          </span>
          {cartCount > 0 && onResetCart && (
            <button
              type="button"
              onClick={onResetCart}
              style={{
                background: '#ffffff',
                border: '1px solid #c7d2fe',
                borderRadius: '6px',
                padding: '2px 8px',
                fontSize: '0.75rem',
                color: '#4338ca',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              ล้าง
            </button>
          )}
        </div>

        {userEmail ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.85rem', color: '#334155', fontWeight: 600 }}>
              👤 {userEmail}
            </span>
            <button
              type="button"
              onClick={onLogout}
              style={{
                background: '#fee2e2',
                color: '#dc2626',
                border: '1px solid #fecaca',
                padding: '7px 12px',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              ออกจากระบบ
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenLogin}
            style={{
              background: '#4338ca',
              color: '#ffffff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            🔐 เข้าสู่ระบบ
          </button>
        )}
      </div>
    </header>
  );
};
