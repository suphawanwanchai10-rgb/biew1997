import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  userEmail: string | null;
  onLogout: () => void;
}

export const Navbar: FC<NavbarProps> = ({ userEmail, onLogout }) => {
  const { pathname } = useLocation();
  const { totalItems, totalPrice, clearCart } = useCart();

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
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none'
        }}
      >
        <span style={{ fontSize: '1.6rem' }}>🏬</span>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.2rem', color: '#312e81' }}>Campus Shop 2026</h1>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            24-40901-2103 • นางสาวศุภาวรรณ บุดดีคำ (69409010904)
          </span>
        </div>
      </Link>

      <nav style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link
          to="/"
          style={{
            textDecoration: 'none',
            color: pathname === '/' ? '#1e3a8a' : '#475569',
            fontWeight: pathname === '/' ? 700 : 600,
            borderBottom: pathname === '/' ? '2px solid #1e3a8a' : '2px solid transparent',
            paddingBottom: '2px'
          }}
        >
          หน้าหลัก
        </Link>
        <Link
          to="/cart"
          style={{
            textDecoration: 'none',
            color: pathname === '/cart' ? '#1e3a8a' : '#2563eb',
            fontWeight: pathname === '/cart' ? 700 : 600,
            borderBottom: pathname === '/cart' ? '2px solid #1e3a8a' : '2px solid transparent',
            paddingBottom: '2px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <span>🛒 ตะกร้า</span>
          {totalItems > 0 && (
            <span
              style={{
                background: '#ef4444',
                color: '#ffffff',
                borderRadius: '9999px',
                padding: '2px 8px',
                fontSize: '0.75rem',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              {totalItems}
            </span>
          )}
        </Link>
        <Link
          to="/manage"
          style={{
            textDecoration: 'none',
            color: pathname === '/manage' ? '#1e3a8a' : '#475569',
            fontWeight: pathname === '/manage' ? 700 : 600,
            borderBottom: pathname === '/manage' ? '2px solid #1e3a8a' : '2px solid transparent',
            paddingBottom: '2px'
          }}
        >
          ⚙️ จัดการสินค้า
        </Link>
      </nav>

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
          <Link to="/cart" style={{ textDecoration: 'none', color: '#1e1b4b' }}>
            🛒 <strong>{totalItems}</strong> ชิ้น |{' '}
            <strong>฿{totalPrice.toLocaleString('th-TH')}</strong>
          </Link>
          {totalItems > 0 && (
            <button
              type="button"
              onClick={clearCart}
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
          <Link
            to="/login"
            className="btn-hover-lift"
            style={{
              textDecoration: 'none',
              background: '#4338ca',
              color: '#ffffff',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600
            }}
          >
            🔐 เข้าสู่ระบบ
          </Link>
        )}
      </div>
    </header>
  );
};
