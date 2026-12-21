import { useCallback, useEffect, useState, type FC } from 'react';
import type { Category, Product } from '../types/product';
import { productService } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

interface HomePageProps {
  userEmail: string | null;
  authNotice: string | null;
  onDismissNotice: () => void;
}

async function fetchCatalog(): Promise<[Product[], Category[]]> {
  return Promise.all([
    productService.getProducts(),
    productService.getCategories()
  ]);
}

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'ไม่สามารถโหลดข้อมูลสินค้าได้';
}

function resolveCategoryId(category?: Category | string): string | null {
  if (typeof category === 'object' && category !== null) {
    return category._id;
  }
  if (typeof category === 'string' && category.trim() !== '') {
    return category;
  }
  return null;
}

export const HomePage: FC<HomePageProps> = ({
  userEmail,
  authNotice,
  onDismissNotice
}) => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [prods, cats] = await fetchCatalog();
      setProducts(prods);
      setCategories(cats);
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchCatalog()
      .then(([prods, cats]) => {
        if (!active) return;
        setProducts(prods);
        setCategories(cats);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleAddProduct = (product: Product, quantity: number) => {
    addToCart(product, quantity);
    setCartNotice(`เพิ่ม "${product.name}" (${quantity} ชิ้น) ลงในตะกร้าแล้ว`);
  };

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => {
          const catId = resolveCategoryId(p.categoryId) ?? resolveCategoryId(p.category);
          return catId === selectedCategory;
        });

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '24px' }}>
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
            onClick={onDismissNotice}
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

      {cartNotice && (
        <div
          style={{
            background: '#eff6ff',
            border: '1px solid #bfdbfe',
            color: '#1e3a8a',
            padding: '10px 16px',
            borderRadius: '10px',
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>🛒 {cartNotice}</span>
          <button
            type="button"
            onClick={() => setCartNotice(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#1e3a8a',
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
          background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
          color: '#fff',
          padding: '28px 30px',
          borderRadius: '14px',
          marginBottom: '20px'
        }}
      >
        <h2 style={{ margin: '0 0 8px' }}>ยินดีต้อนรับสู่ Campus Shop!</h2>
        <p style={{ margin: 0, opacity: 0.92 }}>
          เลือกซื้อสินค้าคุณภาพจากวิทยาลัยอาชีวศึกษาอุดรธานี
        </p>
      </section>

      <section
        style={{
          background: '#ffffff',
          border: '1px solid #e0e7ff',
          borderRadius: '12px',
          padding: '14px 20px',
          marginBottom: '20px',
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

      {!loading && !error && (
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid #cbd5e1',
              background: selectedCategory === 'all' ? '#1e3a8a' : '#fff',
              color: selectedCategory === 'all' ? '#fff' : '#334155',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            ทั้งหมด ({products.length})
          </button>
          {categories.map((c) => (
            <button
              type="button"
              key={c._id}
              onClick={() => setSelectedCategory(c._id)}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                border: '1px solid #cbd5e1',
                background: selectedCategory === c._id ? '#1e3a8a' : '#fff',
                color: selectedCategory === c._id ? '#fff' : '#334155',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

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
          {filteredProducts.map((p) => (
            <ProductCard key={p._id} product={p} onAddToCart={handleAddProduct} />
          ))}
        </div>
      )}
    </div>
  );
};
