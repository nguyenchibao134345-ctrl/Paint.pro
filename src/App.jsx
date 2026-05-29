import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import Products from './pages/public/Products';
import Consulting from './pages/public/Consulting';
import Login from './pages/public/Login';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import Branches from './pages/admin/Branches';
import Inventory from './pages/admin/Inventory';
import Sales from './pages/admin/Sales';
import Finance from './pages/admin/Finance';
import Personnel from './pages/admin/Personnel';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<div className="container" style={{padding: '4rem 0'}}><h2>Giới thiệu</h2></div>} />
          <Route path="products" element={<Products />} />
          <Route path="consulting" element={<Consulting />} />
          <Route path="pricing" element={<div className="container" style={{padding: '4rem 0'}}><h2>Đơn giá</h2></div>} />
          <Route path="promotions" element={<div className="container" style={{padding: '4rem 0'}}><h2>Khuyến mãi</h2></div>} />
        </Route>
        
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="branches" element={<Branches />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="sales" element={<Sales />} />
          <Route path="finance" element={<Finance />} />
          <Route path="personnel" element={<Personnel />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
