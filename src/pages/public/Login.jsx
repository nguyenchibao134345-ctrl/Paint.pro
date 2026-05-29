import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PaintBucket, Mail, Lock } from 'lucide-react';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Giả lập delay đăng nhập
    setTimeout(() => {
      setLoading(false);
      navigate('/admin/dashboard');
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left: Form */}
        <div className="login-form-section">
          <Link to="/" className="brand" style={{marginBottom: '3rem', color: 'var(--text-main)'}}>
            <PaintBucket size={32} color="var(--primary)" />
            <span className="brand-text" style={{fontSize: '1.5rem', fontWeight: 800}}>PAINT<span className="brand-highlight" style={{color: 'var(--primary)'}}>PRO</span></span>
          </Link>
          
          <div className="login-header">
            <h1>Đăng nhập hệ thống</h1>
            <p>Dành cho quản lý và nhân viên đại lý</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <label className="input-label">Email hoặc Tên đăng nhập</label>
              <div style={{position: 'relative'}}>
                <Mail size={20} style={{position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)'}} />
                <input 
                  type="text" 
                  className="input-field" 
                  style={{width: '100%', paddingLeft: '40px'}}
                  placeholder="admin@colormart.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Mật khẩu</label>
              <div style={{position: 'relative'}}>
                <Lock size={20} style={{position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)'}} />
                <input 
                  type="password" 
                  className="input-field" 
                  style={{width: '100%', paddingLeft: '40px'}}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <a href="#" className="forgot-password">Quên mật khẩu?</a>

            <button type="submit" className="btn btn-primary btn-login" disabled={loading}>
              {loading ? 'Đang xác thực...' : 'Đăng Nhập'}
            </button>
          </form>
        </div>

        {/* Right: Branding/Image */}
        <div className="login-image-section">
          <h2>Paint Pro ERP</h2>
          <p>Hệ thống quản lý chuỗi đại lý sơn chuyên nghiệp. Kiểm soát tồn kho, công nợ, và doanh thu theo thời gian thực.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
