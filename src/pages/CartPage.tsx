import type { FC } from 'react';
import { Link } from 'react-router-dom';

interface CartPageProps {
  cartCount?: number;
  totalSpent?: number;
  onResetCart?: () => void;
}

export const CartPage: FC<CartPageProps> = ({
  cartCount = 0,
  totalSpent = 0,
  onResetCart
}) => {
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '24px' }}>
      <h2 style={{ color: '#1e3a8a', marginTop: 0 }}>🛒 ตะกร้าสินค้าของคุณ</h2>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>
        หน้านี้จะเชื่อมต่อกับ Global Context ในสัปดาห์หน้าครับ!
      </p>

      {cartCount > 0 ? (
        <div
          style={{
            background: '#ffffff',
            padding: '24px',
            borderRadius: '12px',
            border: '1px solid #c7d2fe',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e1b4b' }}>
              มีสินค้าในตะกร้าทั้งหมด {cartCount} ชิ้น
            </div>
            <div style={{ fontSize: '0.95rem', color: '#4338ca', marginTop: '4px' }}>
              ยอดรวมโดยประมาณ: <strong>฿{totalSpent.toLocaleString('th-TH')}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            {onResetCart && (
              <button
                type="button"
                onClick={onResetCart}
                style={{
                  background: '#fee2e2',
                  color: '#dc2626',
                  border: '1px solid #fecaca',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                ล้างตะกร้า
              </button>
            )}
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                background: '#1e3a8a',
                color: '#ffffff',
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: 600
              }}
            >
              เลือกซื้อสินค้าเพิ่ม
            </Link>
          </div>
        </div>
      ) : (
        <div
          style={{
            background: '#f8fafc',
            padding: '32px 24px',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            textAlign: 'center',
            color: '#475569'
          }}
        >
          <p style={{ margin: '0 0 16px', fontSize: '1rem' }}>ยังไม่มีสินค้าในตะกร้า</p>
          <Link
            to="/"
            style={{
              display: 'inline-block',
              textDecoration: 'none',
              background: '#1e3a8a',
              color: '#ffffff',
              padding: '9px 18px',
              borderRadius: '8px',
              fontWeight: 600
            }}
          >
            ← กลับไปเลือกซื้อสินค้า
          </Link>
        </div>
      )}
    </div>
  );
};
