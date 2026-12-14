import { useState, type FC, type FormEvent } from 'react';

interface LoginPageProps {
  onLoginSuccess: (token: string, email: string) => void;
  onCancel: () => void;
}

interface LoginResponse {
  token?: string;
  message?: string;
  data?: {
    token?: string;
  };
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://api.kruoh.dev').replace(/\/+$/, '');

export const LoginPage: FC<LoginPageProps> = ({ onLoginSuccess, onCancel }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });

      const data = (await response.json().catch(() => ({}))) as LoginResponse;
      if (!response.ok) {
        throw new Error(data.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง');
      }

      const token = data.token || data.data?.token;
      if (!token) {
        throw new Error('ไม่พบ JWT Token จากเซิร์ฟเวอร์');
      }

      onLoginSuccess(token, email.trim());
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: '420px',
        margin: '40px auto',
        padding: '28px',
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e0e7ff',
        boxShadow: '0 10px 25px -5px rgba(67, 56, 202, 0.1)'
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <span style={{ fontSize: '2.5rem' }}>🔐</span>
        <h2 style={{ margin: '8px 0 4px', color: '#312e81' }}>เข้าสู่ระบบผู้ดูแลร้าน</h2>
        <p style={{ margin: 0, fontSize: '0.84rem', color: '#64748b' }}>
          ใช้อีเมลและรหัสผ่านที่สมัครไว้ใน api.kruoh.dev
        </p>
      </div>

      {error && (
        <div
          style={{
            background: '#fef2f2',
            border: '1px solid #fecaca',
            padding: '10px 14px',
            borderRadius: '8px',
            color: '#dc2626',
            fontSize: '0.85rem',
            marginBottom: '16px'
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '14px' }}>
          <label
            htmlFor="login-email"
            style={{
              display: 'block',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#334155',
              marginBottom: '6px'
            }}
          >
            อีเมล
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@udvc.ac.th"
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '0.95rem'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label
            htmlFor="login-password"
            style={{
              display: 'block',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#334155',
              marginBottom: '6px'
            }}
          >
            รหัสผ่าน
          </label>
          <input
            id="login-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '0.95rem'
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            background: loading ? '#6366f1' : '#4338ca',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: loading ? 'wait' : 'pointer'
          }}
        >
          {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
        </button>

        <button
          type="button"
          onClick={onCancel}
          style={{
            width: '100%',
            marginTop: '10px',
            padding: '8px',
            background: 'transparent',
            border: 'none',
            color: '#64748b',
            fontSize: '0.9rem',
            cursor: 'pointer'
          }}
        >
          ยกเลิก
        </button>
      </form>
    </div>
  );
};
