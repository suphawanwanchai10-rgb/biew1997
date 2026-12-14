import { useCallback, useEffect, useState } from 'react';
import type { Category, Product } from './types/product';
import { productService } from './services/api';
import { ProductCard } from './components/ProductCard';
import { Navbar } from './components/Navbar';
import { LoginPage } from './pages/LoginPage';

export default function App() {
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('user_email');
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [prods, cats] = await Promise.all([
        productService.getProducts(),
        productService.getCategories()
      ]);
      setProducts(prods);
      setCategories(cats);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'ไม่สามารถโหลดข้อมูลสินค้าได้';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      productService.getProducts(),
      productService.getCategories()
    ])
      .then(([prods, cats]) => {
        if (!active) return;
        setProducts(prods);
        setCategories(cats);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message = err instanceof Error ? err.message : 'ไม่สามารถโหลดข้อมูลสินค้าได้';
        setError(message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLoginSuccess = (token: string, email: string) => {
    localStorage.setItem('user_token', token);
    localStorage.setItem('user_email', email);
    setUserEmail(email);
    setShowLoginModal(false);
    setAuthNotice(`เข้าสู่ระบบสำเร็จ ยินดีต้อนรับคุณ ${email}!`);
    void loadData();
  };

  const handleLogout = () => {
    localStorage.removeItem('user_token');
    localStorage.removeItem('user_email');
    setUserEmail(null);
    setAuthNotice('ออกจากระบบเรียบร้อยแล้ว');
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartCount((prev) => prev + quantity);
    setTotalSpent((prev) => prev + product.price * quantity);
  };

  const handleResetCart = () => {
    setCartCount(0);
    setTotalSpent(0);
  };

  return (
    <div>
      <Navbar
        userEmail={userEmail}
        cartCount={cartCount}
        totalSpent={totalSpent}
        onResetCart={handleResetCart}
        onOpenLogin={() => {
          setAuthNotice(null);
          setShowLoginModal(true);
        }}
        onLogout={handleLogout}
      />

      <main style={{ maxWidth: '1040px', margin: '24px auto', padding: '0 24px 40px' }}>
        {showLoginModal ? (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onCancel={() => setShowLoginModal(false)}
          />
        ) : (
          <>
            {authNotice && (
              <div
                style={{
                  background: '#ecfdf5',
                  border: '1px solid #a7f3d0',
                  color: '#065f46',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>✅ {authNotice}</span>
                <button
                  type="button"
                  onClick={() => setAuthNotice(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#065f46',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}
                >
                  ✕
                </button>
              </div>
            )}

            <section
              style={{
                background: '#ffffff',
                border: '1px solid #e0e7ff',
                borderRadius: '12px',
                padding: '16px 20px',
                marginBottom: '24px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e1b4b' }}>
                  สถานะการใช้งาน:{' '}
                  {userEmail ? (
                    <span style={{ color: '#059669' }}>เข้าสู่ระบบในชื่อ {userEmail} ✅</span>
                  ) : (
                    <span style={{ color: '#64748b' }}>ผู้เยี่ยมชม (Guest)</span>
                  )}
                </div>
                {!loading && !error && (
                  <div style={{ fontSize: '0.86rem', color: '#475569', marginTop: '4px' }}>
                    พบสินค้าทั้งสิ้น <strong>{products.length}</strong> รายการ
                    {categories.length > 0 && (
                      <span> จากหมวดหมู่: {categories.map((c) => c.name).join(', ')}</span>
                    )}
                  </div>
                )}
              </div>
            </section>

            {loading && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>⏳</div>
                <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                  กำลังเชื่อมต่อ api.kruoh.dev และดึงข้อมูลสินค้า...
                </p>
              </div>
            )}

            {error && (
              <div
                style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  color: '#dc2626',
                  marginBottom: '24px'
                }}
              >
                <strong>เกิดข้อผิดพลาด:</strong> {error}
                <button
                  type="button"
                  onClick={loadData}
                  style={{
                    marginLeft: '16px',
                    padding: '6px 14px',
                    background: '#dc2626',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 600
                  }}
                >
                  ลองใหม่อีกครั้ง
                </button>
              </div>
            )}

            {!loading && !error && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: '20px'
                }}
              >
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} onAddToCart={handleAddToCart} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
