import { describe, it, expect } from 'vitest';
import { sanitizeInput } from './sanitize';

describe('ระบบป้องกัน XSS (Input Sanitization)', () => {
  it('ควรแปลงอักขระพิเศษ HTML เพื่อป้องกัน <script> injection', () => {
    const dirty = '<script>alert("XSS")</script>';
    expect(sanitizeInput(dirty)).toBe('&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;');
  });

  it('ควรแปลงเครื่องหมาย & และ single quote ได้ถูกต้อง', () => {
    expect(sanitizeInput("A & B's Shop")).toBe('A &amp; B&#x27;s Shop');
  });

  it('ควรคงข้อความภาษาไทยและตัวเลขปกติไว้เหมือนเดิม', () => {
    expect(sanitizeInput('เสื้อช็อป UDVC รุ่น 2026')).toBe('เสื้อช็อป UDVC รุ่น 2026');
  });
});
