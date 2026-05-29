import React from 'react';
import { Users } from 'lucide-react';

const Personnel = () => {
  return (
    <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Users size={32} color="var(--primary)" />
        <h1 style={{ color: 'var(--text-main)' }}>Quản lý Nhân sự</h1>
      </div>
      <p style={{ color: 'var(--text-muted)' }}>
        Giao diện Quản lý Nhân sự đang được xây dựng. 
        Tại đây, bạn sẽ có thể cấp quyền cho Nhân viên bán hàng, Kế toán, và Thủ kho, cũng như theo dõi hoa hồng/chỉ tiêu.
      </p>
    </div>
  );
};

export default Personnel;
