import { useCallback, useEffect, useState, type FC } from 'react';
import type { Category, Product } from '../types/product';
import { productService } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { SkeletonCard } from '../components/SkeletonCard';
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
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleAddProduct = (product: Product, quantity: number) => {
    addToCart(product, quantity);
    setToastMessage(`เพิ่ม "${product.name}" (${quantity} ชิ้น) ลงตะกร้าแล้ว!`);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      (resolveCategoryId(p.categoryId) ?? resolveCategoryId(p.category)) === selectedCategory;
    const matchesSearch =
      normalizedQuery === '' ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      (p.description ?? '').toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-container">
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
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '20px'
          }}
        >
          <input
            type="search"
            aria-label="ค้นหาสินค้า"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 ค้นหาชื่อสินค้าหรือรายละเอียด..."
            style={{
              width: '100%',
              maxWidth: '420px',
              padding: '9px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              fontSize: '0.92rem',
              background: '#ffffff'
            }}
          />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-hover-lift"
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
                className="btn-hover-lift"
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
        </div>
      )}

      {loading && (
        <div className="product-grid" aria-label="กำลังโหลดสินค้า">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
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
            className="btn-hover-lift"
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
        filteredProducts.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '32px 24px',
              textAlign: 'center',
              color: '#64748b'
            }}
          >
            <p style={{ margin: '0 0 12px' }}>ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา</p>
            <button
              type="button"
              className="btn-hover-lift"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              style={{
                padding: '8px 16px',
                background: '#1e3a8a',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              แสดงสินค้าทั้งหมด
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((p) => (
              <ProductCard key={p._id} product={p} onAddToCart={handleAddProduct} />
            ))}
          </div>
        )
      )}

      {toastMessage && (
        <div className="toast-notification" role="status" aria-live="polite">
          <span>🛒 {toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.95rem'
            }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};
