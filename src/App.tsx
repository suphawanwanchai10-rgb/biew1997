import { Suspense, lazy, useState, type FC } from 'react';
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { SkeletonCard } from './components/SkeletonCard';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((module) => ({ default: module.HomePage }))
);
const CartPage = lazy(() =>
  import('./pages/CartPage').then((module) => ({ default: module.CartPage }))
);
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((module) => ({ default: module.LoginPage }))
);
const ProductManagePage = lazy(() =>
  import('./pages/ProductManagePage').then((module) => ({ default: module.ProductManagePage }))
);

const RouteFallback: FC = () => (
  <div className="page-container" aria-busy="true" aria-label="กำลังโหลดเนื้อหา">
    <div className="product-grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  </div>
);

const NotFoundPage: FC = () => (
  <div style={{ maxWidth: '640px', margin: '60px auto', padding: '24px', textAlign: 'center' }}>
    <h2 style={{ color: '#1e3a8a', marginBottom: '8px' }}>404 — ไม่พบหน้าที่ต้องการ</h2>
    <p style={{ color: '#475569', marginBottom: '20px' }}>
      เส้นทางที่คุณเปิดไม่มีอยู่ในระบบ กรุณากลับไปยังหน้าหลัก
    </p>
    <Link
      to="/"
      style={{
        display: 'inline-block',
        textDecoration: 'none',
        background: '#1e3a8a',
        color: '#ffffff',
        padding: '10px 18px',
        borderRadius: '8px',
        fontWeight: 600
      }}
    >
      ← กลับหน้าหลัก
    </Link>
  </div>
);

function AppContent() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('user_email');
  });
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const handleLoginSuccess = (token: string, email: string) => {
    localStorage.setItem('user_token', token);
    localStorage.setItem('user_email', email);
    setUserEmail(email);
    setAuthNotice(`เข้าสู่ระบบสำเร็จ ยินดีต้อนรับคุณ ${email}!`);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('user_token');
    localStorage.removeItem('user_email');
    setUserEmail(null);
    setAuthNotice('ออกจากระบบเรียบร้อยแล้ว');
  };

  return (
    <div>
      <Navbar userEmail={userEmail} onLogout={handleLogout} />

      <main style={{ paddingBottom: '40px' }}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  userEmail={userEmail}
                  authNotice={authNotice}
                  onDismissNotice={() => setAuthNotice(null)}
                />
              }
            />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/manage" element={<ProductManagePage />} />
            <Route
              path="/login"
              element={
                <LoginPage
                  onLoginSuccess={handleLoginSuccess}
                  onCancel={() => navigate('/')}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </CartProvider>
  );
}
