import { useEffect, useState, type FC } from 'react';
import { Link } from 'react-router-dom';
import type { Category, Product } from '../types/product';
import { productService } from '../services/api';
import { ProductForm } from '../components/ProductForm';

export const ManagePage: FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(true);
  const [submittedItems, setSubmittedItems] = useState<Partial<Product>[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    productService
      .getCategories()
      .then((cats) => {
        if (active) setCategories(cats);
      })
      .catch(() => {
        if (active) {
          setCategories([{ _id: 'default', name: 'สินค้าทั่วไป' }]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleCreateProduct = async (formData: Partial<Product>) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    setSubmittedItems((prev) => [formData, ...prev]);
    setStatusMessage(`ตรวจสอบข้อมูล "${formData.name}" ผ่านเรียบร้อย! (พร้อมส่ง API ในสัปดาห์หน้า)`);
    setShowForm(false);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '32px auto', padding: '0 24px 40px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <h2 style={{ margin: '0 0 4px', color: '#1e3a8a' }}>⚙️ จัดการสินค้า (Manage Products)</h2>
          <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>
            ทดสอบ Controlled Form และ Validation ก่อนเชื่อมต่อ CRUD API
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setStatusMessage(null);
              setShowForm(true);
            }}
            style={{
              padding: '9px 16px',
              background: '#1e3a8a',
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

      {statusMessage && (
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
          <span>✅ {statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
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

      {showForm ? (
        <ProductForm
          categories={categories}
          onSubmit={handleCreateProduct}
          onCancel={() => setShowForm(false)}
        />
      ) : (
        <div
          style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '24px',
            textAlign: 'center',
            color: '#475569'
          }}
        >
          <p style={{ margin: '0 0 14px' }}>ปิดฟอร์มเพิ่มสินค้าแล้ว</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setShowForm(true)}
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
              เปิดฟอร์มอีกครั้ง
            </button>
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                padding: '8px 16px',
                background: '#ffffff',
                color: '#334155',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                fontWeight: 600
              }}
            >
              กลับหน้าหลัก
            </Link>
          </div>
        </div>
      )}

      {submittedItems.length > 0 && (
        <section style={{ marginTop: '24px' }}>
          <h3 style={{ color: '#1e1b4b', fontSize: '1rem', marginBottom: '12px' }}>
            📋 ข้อมูลสินค้าที่ผ่านการตรวจสอบ ({submittedItems.length} รายการ)
          </h3>
          <div style={{ display: 'grid', gap: '10px' }}>
            {submittedItems.map((item, idx) => (
              <div
                key={`${item.name ?? 'item'}-${idx}`}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: '#0f172a' }}>{item.name}</div>
                  <div style={{ fontSize: '0.84rem', color: '#64748b' }}>
                    สต็อก: {item.stock} ชิ้น
                    {item.description ? ` • ${item.description}` : ''}
                  </div>
                </div>
                <div style={{ fontWeight: 700, color: '#1e3a8a' }}>
                  ฿{Number(item.price || 0).toLocaleString('th-TH')}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
