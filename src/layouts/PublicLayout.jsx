import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { PaintBucket, Phone, MapPin, User } from 'lucide-react';
import './PublicLayout.css'; // We will create this

const PublicLayout = () => {
  return (
    <div className="public-layout">
      {/* Top Header */}
      <div className="top-bar glass">
        <div className="container top-bar-content">
          <div className="contact-info">
            <span className="contact-item"><Phone size={14} /> Hotline: 0909 123 456</span>
            <span className="contact-item"><MapPin size={14} /> 123 Đường Sơn Nước, TP.HCM</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar glass">
        <div className="container nav-content">
          <div className="brand" style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)'}}>
            <PaintBucket size={28} />
            <span>PAINT<span style={{color: 'var(--text-main)'}}>PRO</span></span>
          </div>
          
          <ul className="nav-links">
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/about">Giới thiệu</Link></li>
            <li><Link to="/products?brand=jotun">Jotun</Link></li>
            <li><Link to="/products?brand=nippon">Nippon</Link></li>
            <li><Link to="/products?brand=dulux">Dulux</Link></li>
            <li><Link to="/consulting">Tư vấn</Link></li>
            <li><Link to="/pricing">Đơn giá</Link></li>
            <li><Link to="/promotions" className="promo-link">Khuyến mãi</Link></li>
          </ul>

          <div className="nav-actions">
            <Link to="/login" className="btn btn-secondary btn-sm">
              <User size={16} /> Đăng nhập
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-col">
            <h3>PAINT PRO</h3>
            <p>Đại lý ủy quyền chính hãng các dòng sơn cao cấp Jotun, Nippon, Dulux.</p>
          </div>
          <div className="footer-col">
            <h4>Liên hệ</h4>
            <p>123 Đường Sơn Nước, Quận 1, TP.HCM</p>
            <p>Email: contact@paintpro.com</p>
            <p>Hotline: 0909 123 456</p>
          </div>
          <div className="footer-col">
            <h4>Bản đồ</h4>
            <div className="map-placeholder">
              [Google Map]
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Paint Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
