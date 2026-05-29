import React, { useState } from 'react';
import { Search, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import './Sales.css';

// Mock Data
const mockCustomers = [
  { id: 1, name: 'Khách lẻ (Mặc định)', type: 'khach_le', discount: 0 },
  { id: 2, name: 'Thầu XD An Bình', type: 'tho_cap_1', discount: 35 },
  { id: 3, name: 'Đại lý con Hưng Phát', type: 'dai_ly_con', discount: 40 },
];

const mockProducts = [
  { id: 1, brand: 'Dulux', name: 'Sơn lót chống kiềm Weathershield', type: 'Ready-mix', size: '18L', price: 2500000 },
  { id: 2, brand: 'Dulux', name: 'Sơn Base A Ambiance 5 in 1', type: 'Base', size: '5L', price: 950000 },
  { id: 3, brand: 'Jotun', name: 'Sơn ngoại thất Jotashield', type: 'Ready-mix', size: '15L', price: 3100000 },
  { id: 4, brand: 'Nippon', name: 'Sơn nội thất Matex', type: 'Ready-mix', size: '18L', price: 1100000 },
];

const Sales = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(mockCustomers[0]);
  const [cart, setCart] = useState([]);
  const [showMixModal, setShowMixModal] = useState(false);
  const [selectedBase, setSelectedBase] = useState(null);
  const [colorCode, setColorCode] = useState('');

  const addToCart = (product) => {
    if (product.type === 'Base') {
      setSelectedBase(product);
      setShowMixModal(true);
      return;
    }

    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { product, qty: 1, isMixed: false }]);
    }
  };

  const handleMixColor = () => {
    if (!colorCode) return;
    setCart([...cart, { 
      product: selectedBase, 
      qty: 1, 
      isMixed: true, 
      colorCode: colorCode,
      colorantCost: 150000 // Giả lập phí tinh màu
    }]);
    setShowMixModal(false);
    setColorCode('');
  };

  // Tính toán
  const subTotal = cart.reduce((sum, item) => {
    const basePrice = item.product.price * item.qty;
    const colorCost = item.isMixed ? (item.colorantCost * item.qty) : 0;
    return sum + basePrice + colorCost;
  }, 0);

  const discountAmount = (subTotal * selectedCustomer.discount) / 100;
  const total = subTotal - discountAmount;

  return (
    <div className="sales-page">
      {/* Left: Product Selection */}
      <div className="card pos-main">
        <div className="product-search search-bar" style={{width: '100%'}}>
          <Search size={18} />
          <input type="text" placeholder="Quét mã vạch hoặc tìm kiếm sản phẩm..." />
        </div>

        <div className="products-grid">
          {mockProducts.map(p => (
            <div key={p.id} className="pos-product-card" onClick={() => addToCart(p)}>
              <span className="product-brand">{p.brand}</span>
              <div className="product-name">{p.name}</div>
              <div className="badge" style={{alignSelf: 'center', fontSize: '0.65rem'}}>{p.size} - {p.type}</div>
              <div className="product-price">{p.price.toLocaleString()}đ</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Cart & Checkout */}
      <div className="card pos-sidebar">
        <div className="customer-select">
          <label className="input-label">Khách hàng</label>
          <select 
            className="input-field" 
            style={{width: '100%'}}
            value={selectedCustomer.id}
            onChange={(e) => setSelectedCustomer(mockCustomers.find(c => c.id === parseInt(e.target.value)))}
          >
            {mockCustomers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="discount-info">
            <span>Chiết khấu áp dụng:</span>
            <span style={{fontWeight: 'bold', color: 'var(--accent)'}}>{selectedCustomer.discount}%</span>
          </div>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div style={{textAlign: 'center', color: 'var(--text-light)', padding: '2rem 0'}}>
              <ShoppingCart size={48} style={{opacity: 0.2, margin: '0 auto 1rem'}} />
              <p>Chưa có sản phẩm nào</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={idx} className="cart-item">
                <div className="item-info">
                  <div className="item-name">{item.product.name}</div>
                  <div className="item-meta">
                    {item.product.size} {item.isMixed && <span style={{color: 'var(--primary)'}}>| Màu: {item.colorCode}</span>}
                  </div>
                  <div className="item-qty">
                    <button><Minus size={14} /></button>
                    <span>{item.qty}</span>
                    <button><Plus size={14} /></button>
                  </div>
                </div>
                <div className="item-price-calc">
                  <div className="final-price">
                    {((item.product.price + (item.colorantCost || 0)) * item.qty).toLocaleString()}đ
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="order-summary">
          <div className="summary-row">
            <span>Tổng tiền hàng:</span>
            <span>{subTotal.toLocaleString()}đ</span>
          </div>
          <div className="summary-row">
            <span>Chiết khấu ({selectedCustomer.discount}%):</span>
            <span style={{color: 'var(--danger)'}}>-{discountAmount.toLocaleString()}đ</span>
          </div>
          <div className="summary-row total">
            <span>Khách cần trả:</span>
            <span>{total.toLocaleString()}đ</span>
          </div>
              <div style={{display: 'flex', gap: '1rem', marginTop: '1.5rem'}}>
                <button className="btn btn-secondary" style={{flex: 1}} onClick={() => alert('Đang xuất hóa đơn (PDF)...')}>
                  In Hóa Đơn
                </button>
                <button className="btn btn-primary" style={{flex: 1}} onClick={() => alert('Thanh toán thành công! Đã trừ kho và ghi nhận doanh thu.')}>
                  Thanh Toán
                </button>
              </div>
        </div>
      </div>

      {/* Modal Pha Màu */}
      {showMixModal && (
        <div className="modal-overlay">
          <div className="card color-mix-modal">
            <h2>Pha màu vi tính</h2>
            <p style={{color: 'var(--text-muted)', marginBottom: '1rem'}}>
              Đang chọn: <strong>{selectedBase?.name}</strong> ({selectedBase?.size})
            </p>
            
            <div className="input-group">
              <label className="input-label">Nhập mã màu (VD: 70BG 11/250)</label>
              <input 
                type="text" 
                className="input-field" 
                value={colorCode}
                onChange={e => setColorCode(e.target.value)}
                placeholder="Mã màu..."
                autoFocus
              />
            </div>

            <div className="color-preview" style={{backgroundColor: colorCode ? '#4f46e5' : '#e2e8f0'}}>
              {colorCode ? `Mô phỏng: ${colorCode}` : 'Chưa nhập mã màu'}
            </div>

            <p style={{fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem'}}>
              * Hệ thống sẽ tự động trừ: 1 thùng Base A + 150ml Tinh màu
            </p>

            <div style={{display: 'flex', gap: '1rem', justifyContent: 'flex-end'}}>
              <button className="btn btn-secondary" onClick={() => setShowMixModal(false)}>Hủy</button>
              <button className="btn btn-primary" onClick={handleMixColor}>Xác nhận & Thêm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;
