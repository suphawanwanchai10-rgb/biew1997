export interface CartItem {
  id: string;
  price: number;
  quantity: number;
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function calculateVat(subtotal: number, vatRate: number = 0.07): number {
  return Math.round(subtotal * vatRate * 100) / 100;
}

export function calculateGrandTotal(items: CartItem[], discount: number = 0): number {
  const subtotal = calculateSubtotal(items);
  const discounted = Math.max(0, subtotal - discount);
  const vat = calculateVat(discounted);
  return Math.round((discounted + vat) * 100) / 100;
}
