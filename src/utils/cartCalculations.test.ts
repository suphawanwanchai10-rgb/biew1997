import { describe, it, expect } from 'vitest';
import {
  calculateSubtotal,
  calculateVat,
  calculateGrandTotal,
  type CartItem
} from './cartCalculations';

describe('ระบบคำนวณยอดเงินตะกร้าสินค้า (Cart Calculations)', () => {
  it('ควรคำนวณราคารวมของสินค้าในตะกร้าได้ถูกต้อง', () => {
    const items: CartItem[] = [
      { id: '1', price: 100, quantity: 2 },
      { id: '2', price: 50, quantity: 3 }
    ];
    expect(calculateSubtotal(items)).toBe(350);
  });

  it('ควรคืนค่า 0 เมื่อตะกร้าว่างเปล่า', () => {
    expect(calculateSubtotal([])).toBe(0);
  });

  it('ควรคำนวณภาษีมูลค่าเพิ่ม VAT 7% ได้ถูกต้อง', () => {
    expect(calculateVat(100)).toBe(7);
    expect(calculateVat(350)).toBe(24.5);
  });

  it('ควรคำนวณยอดรวมสุทธิหลังหักส่วนลดได้ถูกต้อง', () => {
    const items: CartItem[] = [{ id: '1', price: 1000, quantity: 1 }];
    // Subtotal 1000 - Discount 200 = 800, VAT 7% of 800 = 56, Grand Total = 856
    expect(calculateGrandTotal(items, 200)).toBe(856);
  });

  it('ควรคืนค่า 0 เมื่อส่วนลดมากกว่าราคาสินค้ารวม (ไม่ติดลบ)', () => {
    const items: CartItem[] = [{ id: '1', price: 200, quantity: 1 }];
    expect(calculateGrandTotal(items, 500)).toBe(0);
  });
});
