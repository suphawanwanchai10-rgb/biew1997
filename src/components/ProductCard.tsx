import { useState, type FC } from 'react';
import type { Category, Product } from '../types/product';
import { QuantityCounter } from './QuantityCounter';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product, quantity: number) => void;
}

function resolveCategoryName(category?: Category | string): string | null {
  if (typeof category === 'object' && category !== null && category.name) {
    return category.name;
  }
  if (typeof category === 'string' && category.trim() !== '') {
    return category;
  }
  return null;
}

export const ProductCard: FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const fallbackImg = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500';
  const primaryImage =
    (Array.isArray(product.images) && product.images[0]) || product.image || fallbackImg;
  const maxStock = product.stock && product.stock > 0 ? product.stock : 99;
  const categoryName =
    resolveCategoryName(product.categoryId) ||
    resolveCategoryName(product.category) ||
    'ทั่วไป';

  return (
    <article className="product-card" id={`product-${product._id}`}>
      <div className="product-card-image-wrap">
        <img
          src={primaryImage}
          alt={product.name}
          width={400}
          height={190}
          className="product-card-image"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.src !== fallbackImg) {
              img.src = fallbackImg;
            }
          }}
        />
      </div>

      <div className="product-card-body">
        <span className="product-card-category">{categoryName}</span>
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-desc">
          {product.description || 'สินค้าคุณภาพจากระบบ Campus E-Commerce'}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            margin: '8px 0 12px'
          }}
        >
          <span style={{ fontSize: '0.82rem', color: '#64748b' }}>เลือกจำนวน:</span>
          <QuantityCounter
            quantity={quantity}
            onIncrease={() => setQuantity((q) => Math.min(maxStock, q + 1))}
            onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
            min={1}
            max={maxStock}
          />
        </div>

        <div className="product-card-footer">
          <span className="product-card-price">
            ฿{(product.price * quantity).toLocaleString('th-TH')}
          </span>
          <button
            type="button"
            className="product-card-btn btn-hover-lift"
            onClick={() => onAddToCart && onAddToCart(product, quantity)}
          >
            🛒 ใส่ตะกร้า ({quantity})
          </button>
        </div>
      </div>
    </article>
  );
};
