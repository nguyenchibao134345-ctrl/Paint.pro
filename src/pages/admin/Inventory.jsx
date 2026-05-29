import React, { useState, useEffect } from 'react';
import { Search, Plus, ArrowRightLeft, Edit, AlertCircle, Trash2, X, CheckCircle } from 'lucide-react';
import './Inventory.css';

// Initial Mock Data
const initialInventory = [
  { id: 1, brand: 'Dulux', name: 'Sơn lót chống kiềm Dulux Weathershield', type: 'Ready-mix', sku: 'DX-WS-PR', size: '18L', qty: 45, status: 'ok' },
  { id: 2, brand: 'Dulux', name: 'Sơn Base A Dulux Ambiance 5 in 1', type: 'Base', sku: 'DX-AMB-BA', size: '5L', qty: 2, status: 'low' },
  { id: 3, brand: 'Jotun', name: 'Sơn ngoại thất Jotashield', type: 'Base', sku: 'JT-SH-BC', size: '15L', qty: 28, status: 'ok' },
  { id: 4, brand: 'Colorant', name: 'Tinh màu đỏ (Red 01)', type: 'Colorant', sku: 'COL-R01', size: '1000ml', qty: 150, status: 'ok' },
  { id: 5, brand: 'Nippon', name: 'Sơn nội thất Matex', type: 'Ready-mix', sku: 'NP-MTX', size: '18L', qty: 0, status: 'out' },
];

const Inventory = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [inventory, setInventory] = useState(initialInventory);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal States
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: null, sku: '', brand: 'Dulux', name: '', type: 'Ready-mix', size: '18L', qty: 0 });
  
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Toast State
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const calculateStatus = (qty) => {
    if (qty <= 0) return 'out';
    if (qty <= 5) return 'low';
    return 'ok';
  };

  const handleOpenAddModal = () => {
    setIsEditing(false);
    setFormData({ id: null, sku: '', brand: 'Dulux', name: '', type: 'Ready-mix', size: '18L', qty: 0 });
    setShowModal(true);
  };

  const handleOpenEditModal = (item) => {
    setIsEditing(true);
    setFormData({ ...item });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updatedStatus = calculateStatus(formData.qty);
    const itemToSave = { ...formData, status: updatedStatus };

    if (isEditing) {
      setInventory(inventory.map(item => item.id === itemToSave.id ? itemToSave : item));
      showToast('Đã cập nhật thông tin sản phẩm thành công!');
    } else {
      const newItem = { ...itemToSave, id: Date.now() }; // Giả lập ID
      setInventory([newItem, ...inventory]);
      showToast('Đã thêm sản phẩm mới vào kho!');
    }
    setShowModal(false);
  };

  const confirmDelete = (item) => {
    setItemToDelete(item);
    setShowDeleteConfirm(true);
  };

  const handleDelete = () => {
    setInventory(inventory.filter(item => item.id !== itemToDelete.id));
    setShowDeleteConfirm(false);
    showToast(`Đã xóa sản phẩm ${itemToDelete.sku}`, 'danger');
  };

  // Lọc dữ liệu
  const filteredInventory = inventory.filter(item => {
    const matchesTab = activeTab === 'all' || item.type.toLowerCase().includes(activeTab.toLowerCase());
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="inventory-page" style={{position: 'relative'}}>
      <div className="page-header">
        <div className="header-title">
          <h1>Quản lý Kho hàng</h1>
          <p>Chi nhánh: Trung tâm | Tổng mã hàng: {inventory.length}</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={handleOpenAddModal} style={{background: 'linear-gradient(135deg, #f5d061, #d4af37)', color: 'black'}}>
            <Plus size={18} /> Nhập hàng mới
          </button>
        </div>
      </div>

      <div className="card">
        <div className="tabs">
          <div className={`tab ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>Tất cả</div>
          <div className={`tab ${activeTab === 'base' ? 'active' : ''}`} onClick={() => setActiveTab('base')}>Sơn Base</div>
          <div className={`tab ${activeTab === 'ready' ? 'active' : ''}`} onClick={() => setActiveTab('ready')}>Sơn pha sẵn (Ready-mix)</div>
          <div className={`tab ${activeTab === 'colorant' ? 'active' : ''}`} onClick={() => setActiveTab('colorant')}>Tinh màu</div>
        </div>

        <div className="search-bar" style={{marginBottom: '1.5rem'}}>
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Tìm theo tên, mã SKU..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã SKU</th>
                <th>Thương hiệu</th>
                <th>Tên sản phẩm</th>
                <th>Phân loại</th>
                <th>Quy cách</th>
                <th>Tồn kho</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{textAlign: 'center', padding: '2rem'}}>Không tìm thấy sản phẩm nào.</td>
                </tr>
              ) : filteredInventory.map(item => (
                <tr key={item.id}>
                  <td style={{fontWeight: '600'}}>{item.sku}</td>
                  <td><span className="badge badge-info">{item.brand}</span></td>
                  <td>{item.name}</td>
                  <td>{item.type}</td>
                  <td>{item.size}</td>
                  <td className={`qty-cell ${item.qty <= 5 ? 'qty-low' : ''}`} style={{fontWeight: 'bold'}}>
                    {item.qty} {item.type === 'Colorant' ? 'ml' : 'thùng'}
                  </td>
                  <td>
                    {item.status === 'ok' && <span className="badge badge-success">Còn hàng</span>}
                    {item.status === 'low' && <span className="badge badge-warning"><AlertCircle size={12} style={{marginRight: '4px'}}/> Sắp hết</span>}
                    {item.status === 'out' && <span className="badge badge-danger">Hết hàng</span>}
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon" title="Chỉnh sửa" onClick={() => handleOpenEditModal(item)}>
                        <Edit size={16} color="#3b82f6" />
                      </button>
                      <button className="btn-icon" title="Xóa" onClick={() => confirmDelete(item)}>
                        <Trash2 size={16} color="#ef4444" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tùy chỉnh Modal Nhập/Sửa */}
      {showModal && (
        <div className="custom-modal-overlay">
          <div className="custom-modal-content">
            <div className="modal-header">
              <h2>{isEditing ? 'Chỉnh sửa Sản phẩm' : 'Nhập Sản phẩm Mới'}</h2>
              <button className="btn-close" onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleSave} className="modal-body">
              <div className="input-group">
                <label className="input-label">Mã SKU</label>
                <input required type="text" className="input-field" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Tên sản phẩm</label>
                <input required type="text" className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div style={{display: 'flex', gap: '1rem'}}>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Thương hiệu</label>
                  <select className="input-field" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})}>
                    <option value="Dulux">Dulux</option>
                    <option value="Jotun">Jotun</option>
                    <option value="Nippon">Nippon</option>
                    <option value="Colorant">Colorant</option>
                  </select>
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Phân loại</label>
                  <select className="input-field" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                    <option value="Ready-mix">Ready-mix</option>
                    <option value="Base">Sơn Base</option>
                    <option value="Colorant">Tinh màu</option>
                  </select>
                </div>
              </div>
              <div style={{display: 'flex', gap: '1rem'}}>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Quy cách</label>
                  <input required type="text" className="input-field" value={formData.size} onChange={e => setFormData({...formData, size: e.target.value})} placeholder="VD: 5L, 18L..." />
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Số lượng (Tồn kho)</label>
                  <input required type="number" min="0" className="input-field" value={formData.qty} onChange={e => setFormData({...formData, qty: parseInt(e.target.value) || 0})} />
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                <button type="submit" className="btn btn-primary" style={{background: 'linear-gradient(135deg, #f5d061, #d4af37)', color: 'black'}}>Lưu thông tin</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Xác nhận Xóa */}
      {showDeleteConfirm && (
        <div className="custom-modal-overlay">
          <div className="custom-modal-content" style={{maxWidth: '400px'}}>
            <div className="modal-header">
              <h2 style={{color: '#ef4444'}}>Xác nhận xóa</h2>
              <button className="btn-close" onClick={() => setShowDeleteConfirm(false)}><X size={24} /></button>
            </div>
            <div className="modal-body">
              <p>Bạn có chắc chắn muốn xóa mã <strong>{itemToDelete?.sku}</strong> ra khỏi hệ thống?</p>
              <p style={{fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem'}}>Lưu ý: Hành động này không thể hoàn tác.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowDeleteConfirm(false)}>Hủy</button>
              <button className="btn btn-primary" style={{background: '#ef4444'}} onClick={handleDelete}>Xóa ngay</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div className={`custom-toast ${toast.type}`}>
          {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default Inventory;
