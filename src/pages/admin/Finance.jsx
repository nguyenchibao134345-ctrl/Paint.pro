import React from 'react';
import { Wallet } from 'lucide-react';

const Finance = () => {
  return (
    <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Wallet size={32} color="var(--primary)" />
        <h1 style={{ color: 'var(--text-main)' }}>Tài chính & Công nợ</h1>
      </div>
      <p style={{ color: 'var(--text-muted)' }}>
        Giao diện Tài chính đang được xây dựng. 
        Tại đây, bạn sẽ quản lý sổ quỹ thu/chi, đối soát công nợ gối đầu của các nhà thầu và đại lý con.
      </p>
    </div>
  );
};

export default Finance;
