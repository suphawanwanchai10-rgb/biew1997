import { useCallback, useEffect, useState } from 'react';
import type { Category, Product } from './types/product';
import { productService } from './services/api';
import { ProductCard } from './components/ProductCard';

export default function App() {
  const [student] = useState({
    id: '69409010904',
    name: 'นางสาวศุภาวรรณ บุดดีคำ',
    level: 'ทล.บ. เทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษาอุดรธานี'
  });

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

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartCount((prev) => prev + quantity);
    setTotalSpent((prev) => prev + product.price * quantity);
  };

  const handleResetCart = () => {
    setCartCount(0);
    setTotalSpent(0);
  };

  return (
    <div style={{ maxWidth: '1040px', margin: '32px auto', padding: '24px' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          borderBottom: '2px solid #4338ca',
          paddingBottom: '16px',
          marginBottom: '24px'
        }}
      >
        <div>
          <h1 style={{ color: '#312e81', margin: 0 }}>🏬 Campus Shop 2026</h1>
          <p style={{ color: '#64748b', marginTop: '6px', marginBottom: '4px' }}>
            วิชาการพัฒนาเว็บแอพพลิเคชันขั้นสูง (24-40901-2103) — เชื่อมต่อ API จริงจาก api.kruoh.dev
          </p>
          <div style={{ fontSize: '0.9rem', color: '#334155' }}>
            <strong>ผู้พัฒนา:</strong> {student.name} ({student.id}) — {student.level}
          </div>
          {!loading && !error && (
            <div style={{ fontSize: '0.88rem', color: '#475569', marginTop: '6px' }}>
              พบสินค้าทั้งสิ้น <strong>{products.length}</strong> รายการ
              {categories.length > 0 && (
                <span> จากหมวดหมู่: {categories.map((c) => c.name).join(', ')}</span>
              )}
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: '#eef2ff',
            padding: '10px 16px',
            borderRadius: '10px',
            border: '1px solid #c7d2fe',
            color: '#1e1b4b'
          }}
        >
          <span>
            🛒 ตะกร้า: <strong>{cartCount}</strong> ชิ้น | รวม:{' '}
            <strong>฿{totalSpent.toLocaleString('th-TH')}</strong>
          </span>
          {cartCount > 0 && (
            <button
              type="button"
              onClick={handleResetCart}
              style={{
                background: '#ffffff',
                border: '1px solid #c7d2fe',
                borderRadius: '6px',
                padding: '4px 10px',
                fontSize: '0.8rem',
                color: '#4338ca',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              ล้างตะกร้า
            </button>
          )}
        </div>
      </header>

      <main>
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
      </main>
    </div>
  );
}
