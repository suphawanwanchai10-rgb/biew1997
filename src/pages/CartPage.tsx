import { useState, type FC } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500';

export const CartPage: FC = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const [checkoutDone, setCheckoutDone] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setCheckoutDone(true);
  };

  if (checkoutDone) {
    return (
      <div style={{ maxWidth: '600px', margin: '60px auto', textAlign: 'center', padding: '24px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✅</div>
        <h2 style={{ color: '#059669', margin: '0 0 8px' }}>ดำเนินการสั่งซื้อเรียบร้อย!</h2>
        <p style={{ color: '#64748b', marginBottom: '20px' }}>
          ขอบคุณที่ใช้บริการ Campus Shop 2026
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            padding: '10px 20px',
            background: '#1e3a8a',
            color: '#ffffff',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: 600
          }}
        >
          ← กลับไปเลือกซื้อสินค้าต่อ
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ maxWidth: '600px', margin: '60px auto', textAlign: 'center', padding: '24px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🛒</div>
        <h2 style={{ color: '#1e3a8a', margin: '0 0 8px' }}>ตะกร้าสินค้าว่างเปล่า</h2>
        <p style={{ color: '#64748b', margin: 0 }}>คุณยังไม่ได้เลือกสินค้าใดๆ</p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginTop: '18px',
            padding: '10px 20px',
            background: '#1e3a8a',
            color: '#ffffff',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: 600
          }}
        >
          ← กลับไปเลือกซื้อสินค้า
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '820px', margin: '40px auto', padding: '24px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          gap: '12px',
          flexWrap: 'wrap'
        }}
      >
        <h2 style={{ margin: 0, color: '#1e3a8a' }}>🛒 รายการในตะกร้า ({totalItems} ชิ้น)</h2>
        <button
          type="button"
          onClick={clearCart}
          style={{
            background: '#fee2e2',
            color: '#dc2626',
            border: '1px solid #fecaca',
            padding: '7px 14px',
            borderRadius: '8px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          ล้างตะกร้า
        </button>
      </div>

      <div
        style={{
          background: '#ffffff',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
          marginBottom: '20px'
        }}
      >
        {items.map((item) => {
          const thumb =
            (Array.isArray(item.product.images) && item.product.images[0]) ||
            item.product.image ||
            FALLBACK_IMG;

          return (
            <div
              key={item.product._id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '14px 20px',
                borderBottom: '1px solid #f1f5f9',
                flexWrap: 'wrap'
              }}
            >
              <img
                src={thumb}
                alt={item.product.name}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== FALLBACK_IMG) {
                    img.src = FALLBACK_IMG;
                  }
                }}
                style={{
                  width: '56px',
                  height: '56px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0'
                }}
              />

              <div style={{ flex: '1 1 180px' }}>
                <div style={{ fontWeight: 600, color: '#0f172a' }}>{item.product.name}</div>
                <div style={{ color: '#2563eb', fontSize: '0.88rem', marginTop: '2px' }}>
                  ฿{item.product.price.toLocaleString('th-TH')}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  aria-label={`ลดจำนวน ${item.product.name}`}
                  onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                >
                  -
                </button>
                <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 600 }}>
                  {item.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`เพิ่มจำนวน ${item.product.name}`}
                  onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                >
                  +
                </button>
              </div>

              <div style={{ fontWeight: 700, minWidth: '90px', textAlign: 'right', color: '#1e1b4b' }}>
                ฿{(item.product.price * item.quantity).toLocaleString('th-TH')}
              </div>

              <button
                type="button"
                aria-label={`ลบ ${item.product.name}`}
                onClick={() => removeFromCart(item.product._id)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  padding: '4px 6px'
                }}
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>

      <div
        style={{
          background: '#f8fafc',
          padding: '20px 24px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap'
        }}
      >
        <div>
          <span style={{ color: '#64748b', fontSize: '0.9rem' }}>ยอดรวมสุทธิ:</span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1e3a8a' }}>
            ฿{totalPrice.toLocaleString('th-TH')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Link
            to="/"
            style={{
              textDecoration: 'none',
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              color: '#334155',
              fontWeight: 600,
              background: '#ffffff'
            }}
          >
            เลือกซื้อเพิ่ม
          </Link>
          <button
            type="button"
            className="btn-hover-lift"
            onClick={handleCheckout}
            style={{
              padding: '12px 24px',
              background: '#059669',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            ชำระเงิน ➔
          </button>
        </div>
      </div>
    </div>
  );
};
