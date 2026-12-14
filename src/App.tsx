import { useState } from 'react';
import type { Product } from './types/product';
import { ProductCard } from './components/ProductCard';

export default function App() {
  const [student] = useState({
    id: '69409010904',
    name: 'นางสาวศุภาวรรณ บุดดีคำ',
    level: 'ทล.บ. เทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษาอุดรธานี'
  });

  const [cartCount, setCartCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartCount((prev) => prev + quantity);
    setTotalSpent((prev) => prev + product.price * quantity);
  };

  const handleResetCart = () => {
    setCartCount(0);
    setTotalSpent(0);
  };

  const [mockProducts] = useState<Product[]>([
    {
      _id: '1',
      name: 'เสื้อช็อปปฏิบัติการ UDVC',
      price: 350,
      description: 'เนื้อผ้าคอตตอนคุณภาพดี ระบายความร้อน เหมาะสำหรับงานช่างและคอมพิวเตอร์',
      category: { _id: 'cat-1', name: 'เครื่องแต่งกาย' },
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500',
      stock: 25
    },
    {
      _id: '2',
      name: 'สมุดบันทึกแล็บไอที 2026',
      price: 60,
      description: 'กระดาษถนอมสายตา 100 แผ่น พร้อมตารางสรุปไวยากรณ์ TypeScript',
      category: { _id: 'cat-2', name: 'อุปกรณ์การเรียน' },
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
      stock: 50
    },
    {
      _id: '3',
      name: 'หูฟังไร้สาย Campus Studio',
      price: 890,
      description: 'เสียงคมชัด ตัดเสียงรบกวน เหมาะสำหรับเรียนออนไลน์และเขียนโค้ด',
      category: { _id: 'cat-3', name: 'อุปกรณ์ไอที' },
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      stock: 15
    }
  ]);

  return (
    <div style={{ maxWidth: '960px', margin: '40px auto', padding: '24px' }}>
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
            วิชาการพัฒนาเว็บแอพพลิเคชันขั้นสูง (24-40901-2103)
          </p>
          <div style={{ fontSize: '0.9rem', color: '#334155' }}>
            <strong>ผู้พัฒนา:</strong> {student.name} ({student.id}) — {student.level}
          </div>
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
        <h2 style={{ color: '#1e1b4b', fontSize: '1.25rem', marginBottom: '16px' }}>
          📦 สินค้าพร้อมโต้ตอบจำนวน & คำนวณยอดตะกร้า (สัปดาห์ที่ 5)
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px'
          }}
        >
          {mockProducts.map((p) => (
            <ProductCard key={p._id} product={p} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </main>
    </div>
  );
}
