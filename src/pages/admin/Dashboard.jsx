import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { TrendingUp, Package, AlertTriangle, Users, ArrowUpRight } from 'lucide-react';
import './Dashboard.css';

const dataRevenue = [
  { name: 'T1', revenue: 400, profit: 160 },
  { name: 'T2', revenue: 300, profit: 161 },
  { name: 'T3', revenue: 200, profit: -80 },
  { name: 'T4', revenue: 278, profit: -112 },
  { name: 'T5', revenue: 189, profit: -21 },
  { name: 'T6', revenue: 239, profit: 141 },
  { name: 'T7', revenue: 349, profit: 181 },
];

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Tổng Quan Hệ Thống</h1>
        <p>Báo cáo doanh thu, lợi nhuận và cảnh báo tồn kho toàn chuỗi.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card-premium">
          <div className="stat-icon-wrapper bg-gradient-gold">
            <TrendingUp size={28} />
          </div>
          <div className="stat-info-premium">
            <h3>DOANH THU THÁNG</h3>
            <div className="stat-value-premium">1.25B</div>
            <div style={{fontSize: '0.75rem', color: '#d4af37', display: 'flex', alignItems: 'center', gap: '4px'}}>
              <ArrowUpRight size={14} /> +12.5% so với tháng trước
            </div>
          </div>
        </div>
        
        <div className="stat-card-premium">
          <div className="stat-icon-wrapper bg-gradient-gold">
            <Package size={28} />
          </div>
          <div className="stat-info-premium">
            <h3>SỐ ĐƠN HÀNG</h3>
            <div className="stat-value-premium">342</div>
            <div style={{fontSize: '0.75rem', color: '#d4af37', display: 'flex', alignItems: 'center', gap: '4px'}}>
              <ArrowUpRight size={14} /> +5.2% so với tháng trước
            </div>
          </div>
        </div>
        
        <div className="stat-card-premium">
          <div className="stat-icon-wrapper bg-gradient-gold">
            <Users size={28} />
          </div>
          <div className="stat-info-premium">
            <h3>CÔNG NỢ CẦN THU</h3>
            <div className="stat-value-premium">450M</div>
            <div style={{fontSize: '0.75rem', color: '#888888'}}>
              Từ 15 khách hàng / nhà thầu
            </div>
          </div>
        </div>
        
        <div className="stat-card-premium">
          <div className="stat-icon-wrapper bg-gradient-rose">
            <AlertTriangle size={28} />
          </div>
          <div className="stat-info-premium">
            <h3>CẢNH BÁO TỒN KHO</h3>
            <div className="stat-value-premium">12 mã</div>
            <div style={{fontSize: '0.75rem', color: '#f87171'}}>
              Cần nhập hàng gấp
            </div>
          </div>
        </div>
      </div>

      {/* Charts & Alerts Grid */}
      <div className="charts-grid">
        {/* Revenue Chart */}
        <div className="premium-card">
          <div className="premium-card-header">
            <h3>Biểu đồ Doanh thu & Lợi nhuận (Tr. VNĐ)</h3>
            <select className="premium-select">
              <option>Năm nay</option>
              <option>Năm ngoái</option>
            </select>
          </div>
          <div className="chart-body">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dataRevenue}
                margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(212, 175, 55, 0.1)" />
                <XAxis dataKey="name" stroke="#888888" tick={{fill: '#888888'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#888888" tick={{fill: '#888888'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(212, 175, 55, 0.05)'}} 
                  contentStyle={{backgroundColor: 'rgba(5, 5, 5, 0.9)', borderColor: '#d4af37', borderRadius: '8px', color: '#fff'}}
                  itemStyle={{color: '#d4af37'}}
                />
                <Legend wrapperStyle={{paddingTop: '20px'}} />
                <Bar dataKey="revenue" name="Doanh thu" fill="url(#colorRevenue)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" name="Lợi nhuận" fill="url(#colorProfit)" radius={[4, 4, 0, 0]} />
                
                {/* Custom Gradients for Bars (Gold and Silver theme) */}
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f5d061" stopOpacity={1}/>
                    <stop offset="95%" stopColor="#996515" stopOpacity={0.8}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e2e8f0" stopOpacity={1}/>
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts List */}
        <div className="premium-card">
          <div className="premium-card-header">
            <h3>Cảnh báo khẩn cấp</h3>
          </div>
          <div className="alerts-list">
            <div className="alert-item-premium danger">
              <div className="alert-icon-wrapper">
                <AlertTriangle size={20} />
              </div>
              <div className="alert-content-premium">
                <h4>Hết hàng Sơn lót chống kiềm</h4>
                <p>Chi nhánh Trung tâm (Còn: 0 thùng)</p>
              </div>
            </div>
            
            <div className="alert-item-premium warning">
              <div className="alert-icon-wrapper">
                <AlertTriangle size={20} />
              </div>
              <div className="alert-content-premium">
                <h4>Công nợ vượt mức: Thầu An Bình</h4>
                <p>Nợ hiện tại: 55tr / Hạn mức: 50tr</p>
              </div>
            </div>
            
            <div className="alert-item-premium danger">
              <div className="alert-icon-wrapper">
                <AlertTriangle size={20} />
              </div>
              <div className="alert-content-premium">
                <h4>Tinh màu đỏ (Red) sắp hết hạn</h4>
                <p>Lô hàng tháng 1/2025. Còn 30 ngày.</p>
              </div>
            </div>
            
            <div className="alert-item-premium info">
              <div className="alert-icon-wrapper">
                <Package size={20} />
              </div>
              <div className="alert-content-premium">
                <h4>Đơn hàng mới chờ duyệt</h4>
                <p>Mã đơn: #ORD-092 (Đại lý con Hưng Phát)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
