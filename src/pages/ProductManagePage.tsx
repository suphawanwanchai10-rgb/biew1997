import { useCallback, useEffect, useState, type FC } from 'react';
import type { Category, Product } from '../types/product';
import { productService } from '../services/api';
import { ProductForm } from '../components/ProductForm';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500';

function getErrorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

export const ProductManagePage: FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, cats] = await Promise.all([
        productService.getProducts(),
        productService.getCategories()
      ]);
      setProducts(prods);
      setCategories(cats);
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        text: `โหลดข้อมูลไม่สำเร็จ: ${getErrorMessage(err, 'เกิดข้อผิดพลาดในการเชื่อมต่อ')}`
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([productService.getProducts(), productService.getCategories()])
      .then(([prods, cats]) => {
        if (!active) return;
        setProducts(prods);
        setCategories(cats);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setFeedback({
          type: 'error',
          text: `โหลดข้อมูลไม่สำเร็จ: ${getErrorMessage(err, 'เกิดข้อผิดพลาดในการเชื่อมต่อ')}`
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (formData: Partial<Product>) => {
    setFeedback(null);
    try {
      if (editingProduct) {
        const updated = await productService.updateProduct(editingProduct._id, formData);
        setProducts((prev) =>
          prev.map((item) => (item._id === editingProduct._id ? { ...item, ...updated } : item))
        );
        setFeedback({ type: 'success', text: `แก้ไขสินค้า "${formData.name}" สำเร็จ!` });
      } else {
        const created = await productService.createProduct(formData);
        if (created && created._id) {
          setProducts((prev) => [created, ...prev]);
        }
        setFeedback({ type: 'success', text: `เพิ่มสินค้าใหม่ "${formData.name}" สำเร็จ!` });
      }
      setIsCreating(false);
      setEditingProduct(null);
      await loadData();
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        text: `เกิดข้อผิดพลาด: ${getErrorMessage(err, 'ไม่สามารถบันทึกข้อมูลสินค้าได้')}`
      });
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`ยืนยันการลบสินค้า "${name}" ใช่หรือไม่?`)) return;
    setFeedback(null);
    try {
      await productService.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setFeedback({ type: 'success', text: `ลบสินค้า "${name}" เรียบร้อยแล้ว` });
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        text: `ลบไม่สำเร็จ: ${getErrorMessage(err, 'ไม่สามารถลบสินค้าได้')}`
      });
    }
  };

  return (
    <div style={{ maxWidth: '1040px', margin: '32px auto', padding: '0 24px 40px' }}>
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
        <div>
          <h2 style={{ margin: 0, color: '#1e3a8a' }}>📦 จัดการสต็อกสินค้า (CRUD Management)</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.88rem' }}>
            จัดการข้อมูลสินค้าครบวงจร (GET, POST, PUT, DELETE) เชื่อมต่อกับ api.kruoh.dev
          </p>
        </div>
        {!isCreating && !editingProduct && (
          <button
            type="button"
            className="btn-hover-lift"
            onClick={() => {
              setFeedback(null);
              setIsCreating(true);
            }}
            style={{
              padding: '9px 18px',
              background: '#059669',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            ➕ เพิ่มสินค้าใหม่
          </button>
        )}
      </div>

      {feedback && (
        <div
          style={{
            background: feedback.type === 'success' ? '#ecfdf5' : '#fef2f2',
            border: `1px solid ${feedback.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
            color: feedback.type === 'success' ? '#065f46' : '#dc2626',
            padding: '12px 16px',
            borderRadius: '10px',
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <span>
            {feedback.type === 'success' ? '✅' : '⚠️'} {feedback.text}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              fontWeight: 700
            }}
          >
            ✕
          </button>
        </div>
      )}

      {(isCreating || editingProduct) && (
        <div style={{ marginBottom: '24px' }}>
          <ProductForm
            key={editingProduct?._id ?? 'create'}
            categories={categories}
            initialData={editingProduct}
            onSubmit={handleSave}
            onCancel={() => {
              setIsCreating(false);
              setEditingProduct(null);
            }}
          />
        </div>
      )}

      {loading ? (
        <p style={{ textAlign: 'center', padding: '48px 0', color: '#64748b' }}>
          ⏳ กำลังโหลดตารางข้อมูลสินค้า...
        </p>
      ) : products.length === 0 ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            padding: '32px',
            textAlign: 'center',
            color: '#64748b'
          }}
        >
          ยังไม่มีข้อมูลสินค้าในระบบ
        </div>
      ) : (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            overflowX: 'auto'
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              fontSize: '0.9rem'
            }}
          >
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ padding: '12px 16px', color: '#475569' }}>รูป</th>
                <th style={{ padding: '12px 16px', color: '#475569' }}>ชื่อสินค้า</th>
                <th style={{ padding: '12px 16px', color: '#475569' }}>ราคา</th>
                <th style={{ padding: '12px 16px', color: '#475569' }}>สต็อก</th>
                <th style={{ padding: '12px 16px', color: '#475569', textAlign: 'right' }}>
                  จัดการ
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const thumb =
                  (Array.isArray(p.images) && p.images[0]) || p.image || FALLBACK_IMG;

                return (
                  <tr key={p._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 16px' }}>
                      <img
                        src={thumb}
                        alt={p.name}
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (img.src !== FALLBACK_IMG) {
                            img.src = FALLBACK_IMG;
                          }
                        }}
                        style={{
                          width: '44px',
                          height: '44px',
                          objectFit: 'cover',
                          borderRadius: '6px',
                          border: '1px solid #e2e8f0'
                        }}
                      />
                    </td>
                    <td style={{ padding: '10px 16px', fontWeight: 600, color: '#0f172a' }}>
                      {p.name}
                    </td>
                    <td style={{ padding: '10px 16px', color: '#2563eb', fontWeight: 600 }}>
                      ฿{p.price.toLocaleString('th-TH')}
                    </td>
                    <td style={{ padding: '10px 16px', color: '#475569' }}>
                      {p.stock ?? 0} ชิ้น
                    </td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setFeedback(null);
                          setEditingProduct(p);
                          setIsCreating(false);
                        }}
                        style={{
                          padding: '5px 10px',
                          background: '#e0f2fe',
                          color: '#0369a1',
                          border: 'none',
                          borderRadius: '6px',
                          marginRight: '6px',
                          cursor: 'pointer',
                          fontWeight: 600
                        }}
                      >
                        ✏️ แก้ไข
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(p._id, p.name)}
                        style={{
                          padding: '5px 10px',
                          background: '#fee2e2',
                          color: '#dc2626',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontWeight: 600
                        }}
                      >
                        🗑️ ลบ
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
