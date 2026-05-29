import React from 'react';
import { Store } from 'lucide-react';

const Branches = () => {
  return (
    <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Store size={32} color="var(--primary)" />
        <h1>Quản lý Chi nhánh</h1>
      </div>
      <p style={{ color: 'var(--text-muted)' }}>
        Giao diện Quản lý hệ thống chuỗi cửa hàng đang được xây dựng. 
        Tại đây, bạn sẽ có thể quản lý doanh thu, nhân sự và cấu hình kho cho từng đại lý cấp dưới.
      </p>
    </div>
  );
};

export default Branches;
