import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Store, 
  PackageSearch, 
  ShoppingCart, 
  Wallet, 
  Users, 
  LogOut,
  Bell
} from 'lucide-react';
import './AdminLayout.css';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Thêm logic clear token ở đây
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>PAINT PRO</h2>
          <span className="branch-badge">CN Trung Tâm</span>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink to="/admin/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <LayoutDashboard size={20} /> Tổng quan
          </NavLink>
          <NavLink to="/admin/branches" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <Store size={20} /> QL Chi nhánh
          </NavLink>
          <NavLink to="/admin/inventory" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <PackageSearch size={20} /> Quản lý kho
          </NavLink>
          <NavLink to="/admin/sales" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <ShoppingCart size={20} /> Bán hàng & Đơn
          </NavLink>
          <NavLink to="/admin/finance" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <Wallet size={20} /> Tài chính & Công nợ
          </NavLink>
          <NavLink to="/admin/personnel" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <Users size={20} /> Quản lý nhân sự
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={20} /> Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="admin-container">
        {/* Header */}
        <header className="admin-header glass">
          <div className="header-search">
            {/* Search bar can go here */}
          </div>
          <div className="header-actions">
            <button className="icon-btn">
              <Bell size={20} />
              <span className="badge-indicator"></span>
            </button>
            <div className="user-profile">
              <div className="avatar">AD</div>
              <div className="user-info">
                <span className="user-name">Admin</span>
                <span className="user-role">Quản trị viên</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
