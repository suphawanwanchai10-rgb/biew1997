import { useState, type FC, type FormEvent } from 'react';
import type { Category, Product } from '../types/product';
import { sanitizeInput } from '../utils/sanitize';

interface ProductFormProps {
  categories: Category[];
  initialData?: Product | null;
  onSubmit: (formData: Partial<Product>) => Promise<void>;
  onCancel: () => void;
}

type FormErrors = Partial<Record<'name' | 'price' | 'stock' | 'image', string>>;

function resolveInitialCategory(
  initialData: Product | null | undefined,
  categories: Category[]
): string {
  const source = initialData?.categoryId ?? initialData?.category;
  if (typeof source === 'object' && source !== null) {
    return source._id;
  }
  if (typeof source === 'string' && source.trim() !== '') {
    return source;
  }
  return categories[0]?._id ?? '';
}

export const ProductForm: FC<ProductFormProps> = ({
  categories,
  initialData,
  onSubmit,
  onCancel
}) => {
  const [name, setName] = useState(initialData?.name || '');
  const [price, setPrice] = useState(initialData ? String(initialData.price) : '');
  const [category, setCategory] = useState(() => resolveInitialCategory(initialData, categories));
  const [description, setDescription] = useState(initialData?.description || '');
  const [image, setImage] = useState(
    (Array.isArray(initialData?.images) && initialData.images[0]) || initialData?.image || ''
  );
  const [stock, setStock] = useState(
    initialData?.stock !== undefined ? String(initialData.stock) : '10'
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeCategory = category || categories[0]?._id || '';

  const validateField = (
    field: 'name' | 'price' | 'stock' | 'image',
    value: string
  ): string | undefined => {
    if (field === 'name') {
      return value.trim() ? undefined : 'กรุณาระบุชื่อสินค้า (ห้ามเว้นว่าง)';
    }
    if (field === 'price') {
      if (!value.trim() || Number.isNaN(Number(value)) || Number(value) <= 0) {
        return 'กรุณาระบุราคาที่มากกว่า 0 บาท';
      }
      return undefined;
    }
    if (field === 'stock') {
      if (value.trim() === '' || Number.isNaN(Number(value)) || Number(value) < 0) {
        return 'จำนวนในสต็อกต้องเป็นตัวเลข 0 ขึ้นไป';
      }
      return undefined;
    }
    if (field === 'image' && value.trim() !== '') {
      try {
        const parsed = new URL(value.trim());
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          return 'กรุณาระบุ URL รูปภาพที่ขึ้นต้นด้วย http:// หรือ https://';
        }
      } catch {
        return 'รูปแบบ URL รูปภาพไม่ถูกต้อง';
      }
    }
    return undefined;
  };

  const validate = (): boolean => {
    const errs: FormErrors = {};
    const nameErr = validateField('name', name);
    const priceErr = validateField('price', price);
    const stockErr = validateField('stock', stock);
    const imageErr = validateField('image', image);

    if (nameErr) errs.name = nameErr;
    if (priceErr) errs.price = priceErr;
    if (stockErr) errs.stock = stockErr;
    if (imageErr) errs.image = imageErr;

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFieldChange = (
    field: 'name' | 'price' | 'stock' | 'image',
    value: string,
    setter: (val: string) => void
  ) => {
    setter(value);
    if (errors[field]) {
      const nextErr = validateField(field, value);
      setErrors((prev) => {
        const updated = { ...prev };
        if (nextErr) {
          updated[field] = nextErr;
        } else {
          delete updated[field];
        }
        return updated;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        name: sanitizeInput(name.trim()),
        price: Number(price),
        category: activeCategory,
        description: sanitizeInput(description.trim()),
        image:
          image.trim() ||
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        stock: Number(stock)
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseStyle = (hasError: boolean) => ({
    width: '100%',
    boxSizing: 'border-box' as const,
    padding: '8px 12px',
    borderRadius: '6px',
    border: hasError ? '1px solid #ef4444' : '1px solid #cbd5e1',
    outlineColor: hasError ? '#ef4444' : '#2563eb',
    fontSize: '0.95rem'
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        background: '#ffffff',
        padding: '24px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0'
      }}
    >
      <h3 style={{ margin: '0 0 16px', color: '#1e3a8a' }}>
        {initialData ? '✏️ แก้ไขข้อมูลสินค้า' : '➕ เพิ่มสินค้าใหม่เข้าร้าน'}
      </h3>

      <div style={{ marginBottom: '12px' }}>
        <label
          htmlFor="product-name"
          style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#334155',
            marginBottom: '4px'
          }}
        >
          ชื่อสินค้า *
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(e) => handleFieldChange('name', e.target.value, setName)}
          placeholder="เช่น เสื้อช็อปวิทยาลัย UDVC"
          style={inputBaseStyle(Boolean(errors.name))}
        />
        {errors.name && (
          <span style={{ display: 'block', marginTop: '4px', color: '#ef4444', fontSize: '0.78rem' }}>
            {errors.name}
          </span>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '12px'
        }}
      >
        <div>
          <label
            htmlFor="product-price"
            style={{
              display: 'block',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#334155',
              marginBottom: '4px'
            }}
          >
            ราคา (บาท) *
          </label>
          <input
            id="product-price"
            type="number"
            value={price}
            onChange={(e) => handleFieldChange('price', e.target.value, setPrice)}
            placeholder="350"
            style={inputBaseStyle(Boolean(errors.price))}
          />
          {errors.price && (
            <span style={{ display: 'block', marginTop: '4px', color: '#ef4444', fontSize: '0.78rem' }}>
              {errors.price}
            </span>
          )}
        </div>

        <div>
          <label
            htmlFor="product-stock"
            style={{
              display: 'block',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#334155',
              marginBottom: '4px'
            }}
          >
            จำนวนในสต็อก *
          </label>
          <input
            id="product-stock"
            type="number"
            value={stock}
            onChange={(e) => handleFieldChange('stock', e.target.value, setStock)}
            placeholder="10"
            style={inputBaseStyle(Boolean(errors.stock))}
          />
          {errors.stock && (
            <span style={{ display: 'block', marginTop: '4px', color: '#ef4444', fontSize: '0.78rem' }}>
              {errors.stock}
            </span>
          )}
        </div>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label
          htmlFor="product-category"
          style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#334155',
            marginBottom: '4px'
          }}
        >
          หมวดหมู่สินค้า
        </label>
        <select
          id="product-category"
          value={activeCategory}
          onChange={(e) => setCategory(e.target.value)}
          style={inputBaseStyle(false)}
        >
          {categories.length === 0 ? (
            <option value="">กำลังโหลดหมวดหมู่...</option>
          ) : (
            categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))
          )}
        </select>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label
          htmlFor="product-image"
          style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#334155',
            marginBottom: '4px'
          }}
        >
          URL รูปภาพสินค้า
        </label>
        <input
          id="product-image"
          type="url"
          value={image}
          onChange={(e) => handleFieldChange('image', e.target.value, setImage)}
          placeholder="https://images.unsplash.com/..."
          style={inputBaseStyle(Boolean(errors.image))}
        />
        {errors.image && (
          <span style={{ display: 'block', marginTop: '4px', color: '#ef4444', fontSize: '0.78rem' }}>
            {errors.image}
          </span>
        )}
      </div>

      <div style={{ marginBottom: '18px' }}>
        <label
          htmlFor="product-description"
          style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#334155',
            marginBottom: '4px'
          }}
        >
          รายละเอียดสินค้า
        </label>
        <textarea
          id="product-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="ระบุเนื้อผ้า ขนาด หรือคุณสมบัติ..."
          style={inputBaseStyle(false)}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          style={{
            padding: '8px 16px',
            background: '#f1f5f9',
            border: '1px solid #cbd5e1',
            borderRadius: '6px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          ยกเลิก
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: '8px 20px',
            background: isSubmitting ? '#93c5fd' : '#1e3a8a',
            color: '#ffffff',
            border: 'none',
            borderRadius: '6px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            fontWeight: 600
          }}
        >
          {isSubmitting ? 'กำลังบันทึก...' : '💾 บันทึกสินค้า'}
        </button>
      </div>
    </form>
  );
};
