import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PaintBucket } from 'lucide-react';
import './Products.css';

const mockProducts = [
  { id: 1, brand: 'Dulux', name: 'Sơn nội thất cao cấp Dulux Ambiance 5 in 1', size: '5L', price: 950000 },
  { id: 2, brand: 'Dulux', name: 'Sơn ngoại thất Weathershield', size: '18L', price: 3200000 },
  { id: 3, brand: 'Jotun', name: 'Sơn ngoại thất Jotashield Bền Màu Tối Ưu', size: '15L', price: 3100000 },
  { id: 4, brand: 'Nippon', name: 'Sơn nội thất Nippon Matex', size: '18L', price: 1100000 },
  { id: 5, brand: 'Jotun', name: 'Sơn lót chống kiềm Jotun Majestic Primer', size: '15L', price: 1800000 },
  { id: 6, brand: 'Dulux', name: 'Sơn chống thấm Dulux Aquatech Flex', size: '20kg', price: 1950000 },
];

const Products = () => {
  const [searchParams] = useSearchParams();
  const brandFilter = searchParams.get('brand');

  const filteredProducts = brandFilter 
    ? mockProducts.filter(p => p.brand.toLowerCase() === brandFilter.toLowerCase())
    : mockProducts;

  return (
    <div className="products-page container">
      <div className="products-header">
        <h1>Danh mục Sản Phẩm {brandFilter ? `- ${brandFilter.toUpperCase()}` : ''}</h1>
        <p>Bảng giá tham khảo các dòng sơn chính hãng. Vui lòng liên hệ để nhận chiết khấu tốt nhất cho thợ và nhà thầu.</p>
      </div>

      <div className="products-grid-view">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-img">
              <PaintBucket size={64} style={{opacity: 0.2}} />
            </div>
            <div className="product-info">
              <span className="product-brand-badge">{product.brand}</span>
              <h3>{product.name}</h3>
              <p style={{fontSize: '0.875rem', color: 'var(--text-muted)'}}>Quy cách: {product.size}</p>
              <div className="product-footer">
                <span className="product-price-label">Giá bán lẻ đề xuất</span>
                <span className="product-price-value">{product.price.toLocaleString()}đ</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
