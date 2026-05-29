import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Droplets, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Điểm Tô Ngôi Nhà Mơ Ước Của Bạn</h1>
          <p>Đại lý sơn nước uy tín số 1. Cung cấp các dòng sơn chính hãng Jotun, Nippon, Dulux với chiết khấu tốt nhất cho thợ, nhà thầu và khách lẻ.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-large">
              Xem Sản Phẩm <ArrowRight size={20} />
            </Link>
            <Link to="/consulting" className="btn btn-secondary btn-large" style={{backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', borderColor: 'rgba(255,255,255,0.3)'}}>
              Dự toán chi phí
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <ShieldCheck size={32} />
            </div>
            <h3>100% Chính Hãng</h3>
            <p>Cam kết sản phẩm chất lượng, nguồn gốc rõ ràng, bảo hành từ nhà máy.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Droplets size={32} />
            </div>
            <h3>Pha Màu Vi Tính</h3>
            <p>Hệ thống máy pha màu hiện đại, độ chuẩn xác màu 99.9% theo bảng màu.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Truck size={32} />
            </div>
            <h3>Giao Hàng Tận Nơi</h3>
            <p>Hỗ trợ vận chuyển miễn phí đến chân công trình trong khu vực nội thành.</p>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="brands-section container">
        <h2 className="section-title">Thương Hiệu Hàng Đầu</h2>
        <p className="section-subtitle">Chúng tôi phân phối các dòng sơn cao cấp nhất thị trường</p>
        
        <div className="brands-grid">
          <Link to="/products?brand=jotun" className="brand-card">
            <img src="https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?q=80&w=2070&auto=format&fit=crop" alt="Jotun Paint" />
            <div className="brand-overlay">
              <h3>JOTUN</h3>
            </div>
          </Link>
          <Link to="/products?brand=dulux" className="brand-card">
            <img src="https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?q=80&w=1974&auto=format&fit=crop" alt="Dulux Paint" />
            <div className="brand-overlay">
              <h3>DULUX</h3>
            </div>
          </Link>
          <Link to="/products?brand=nippon" className="brand-card">
            <img src="https://images.unsplash.com/photo-1588656113941-8e5033c5e886?q=80&w=1974&auto=format&fit=crop" alt="Nippon Paint" />
            <div className="brand-overlay">
              <h3>NIPPON</h3>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
