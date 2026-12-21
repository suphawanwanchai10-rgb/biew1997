import type { FC } from 'react';

export const SkeletonCard: FC = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e0e7ff',
        overflow: 'hidden',
        padding: '16px',
        boxShadow: '0 4px 12px -2px rgba(67, 56, 202, 0.06)'
      }}
    >
      {/* ภาพจำลอง */}
      <div
        className="skeleton-shimmer"
        style={{
          width: '100%',
          height: '175px',
          borderRadius: '10px'
        }}
      />

      {/* หมวดหมู่จำลอง */}
      <div
        className="skeleton-shimmer"
        style={{
          marginTop: '14px',
          height: '12px',
          width: '32%',
          borderRadius: '4px'
        }}
      />

      {/* ชื่อและรายละเอียดจำลอง */}
      <div
        className="skeleton-shimmer"
        style={{
          marginTop: '10px',
          height: '18px',
          width: '74%',
          borderRadius: '4px'
        }}
      />
      <div
        className="skeleton-shimmer"
        style={{
          marginTop: '8px',
          height: '14px',
          width: '92%',
          borderRadius: '4px'
        }}
      />

      {/* ราคาและปุ่มจำลอง */}
      <div
        style={{
          marginTop: '18px',
          paddingTop: '12px',
          borderTop: '1px solid #f1f5f9',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div
          className="skeleton-shimmer"
          style={{ height: '22px', width: '35%', borderRadius: '6px' }}
        />
        <div
          className="skeleton-shimmer"
          style={{ height: '34px', width: '42%', borderRadius: '10px' }}
        />
      </div>
    </div>
  );
};
