import React, { useState, useEffect } from 'react';
import { dashboardService, inventoryService } from '../services/api';
import { Package, Warehouse, Layers, AlertTriangle, RefreshCw, Clock, TrendingUp, Activity } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
  const [data, setData] = useState({
    totalProducts: 0,
    totalWarehouses: 0,
    totalInventoryQuantity: 0,
    totalLowStockProducts: 0,
    recentTransactions: [],
  });
  const [inventoryStock, setInventoryStock] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      const [dashRes, invRes] = await Promise.all([
        dashboardService.getSummary(),
        inventoryService.getAll(),
      ]);
      setData(dashRes.data);
      setInventoryStock(invRes.data || []);
    } catch (err) {
      setError('Please login to load system Dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const getTxBadgeClass = (type) => {
    if (type === 'STOCK_IN') return 'bg-success text-white';
    if (type === 'STOCK_OUT') return 'bg-warning text-dark';
    return 'bg-primary text-white';
  };

  // Chart 1: Warehouse Stock Distribution
  const warehouseStockMap = {};
  inventoryStock.forEach((inv) => {
    const whName = inv.warehouseName || 'Unknown';
    warehouseStockMap[whName] = (warehouseStockMap[whName] || 0) + inv.quantity;
  });

  const barChartData = {
    labels: Object.keys(warehouseStockMap),
    datasets: [
      {
        label: 'Stock Quantity per Warehouse',
        data: Object.values(warehouseStockMap),
        backgroundColor: ['#4f46e5', '#10b981', '#06b6d4', '#8b5cf6', '#f59e0b'],
        borderRadius: 8,
      },
    ],
  };

  // Chart 2: Low Stock vs Normal Stock
  const lowStockCount = data.totalLowStockProducts;
  const normalStockCount = Math.max(0, inventoryStock.length - lowStockCount);

  const pieChartData = {
    labels: ['Normal Stock', 'Low Stock Alert'],
    datasets: [
      {
        data: [normalStockCount, lowStockCount],
        backgroundColor: ['#10b981', '#f43f5e'],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom border-light">
        <div>
          <h3 className="fw-bold mb-1 text-dark d-flex align-items-center">
            <Activity className="me-2 text-primary" size={28} /> Dashboard Overview
          </h3>
          <p className="text-muted small mb-0">Real-time Retail Inventory Metrics & Warehousing Performance</p>
        </div>
        <button className="btn btn-white shadow-sm border btn-sm px-3 rounded-3 d-flex align-items-center fw-semibold text-secondary" onClick={fetchDashboardData}>
          <RefreshCw className="me-2" size={16} /> Refresh Metrics
        </button>
      </div>

      {error && <div className="alert alert-warning shadow-sm border-0 rounded-3 mb-4">{error}</div>}

      {/* Low Stock Warning Alert */}
      {data.totalLowStockProducts > 0 && (
        <div className="alert bg-danger text-white border-0 shadow-sm rounded-3 d-flex align-items-center mb-4 p-3" role="alert">
          <AlertTriangle className="me-3 flex-shrink-0" size={28} />
          <div>
            <h6 className="fw-bold mb-1">Critical Low Stock Warning!</h6>
            <span className="small">There are <strong>{data.totalLowStockProducts}</strong> product(s) falling below minimum stock threshold in your warehouses.</span>
          </div>
        </div>
      )}

      {/* KPI Metric Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="kpi-card-gradient kpi-card-primary text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-white-50 text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Total Products</span>
                <h2 className="fw-bold mb-0 mt-1">{loading ? '...' : data.totalProducts}</h2>
              </div>
              <div className="kpi-icon-bg">
                <Package size={28} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="kpi-card-gradient kpi-card-success text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-white-50 text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Warehouses</span>
                <h2 className="fw-bold mb-0 mt-1">{loading ? '...' : data.totalWarehouses}</h2>
              </div>
              <div className="kpi-icon-bg">
                <Warehouse size={28} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="kpi-card-gradient kpi-card-info text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-white-50 text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Total Stock Qty</span>
                <h2 className="fw-bold mb-0 mt-1">{loading ? '...' : data.totalInventoryQuantity}</h2>
              </div>
              <div className="kpi-icon-bg">
                <Layers size={28} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="kpi-card-gradient kpi-card-danger text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-white-50 text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Low Stock Items</span>
                <h2 className="fw-bold mb-0 mt-1">{loading ? '...' : data.totalLowStockProducts}</h2>
              </div>
              <div className="kpi-icon-bg">
                <AlertTriangle size={28} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Row */}
      <div className="row g-4 mb-4">
        <div className="col-md-8">
          <div className="card-modern p-4 h-100">
            <h6 className="fw-bold mb-3 text-dark d-flex align-items-center">
              <TrendingUp className="me-2 text-primary" size={20} /> Warehouse Stock Distribution
            </h6>
            <div style={{ height: '240px' }}>
              {Object.keys(warehouseStockMap).length > 0 ? (
                <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: false }} />
              ) : (
                <div className="text-center py-5 text-muted small">No warehouse stock data available</div>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card-modern p-4 h-100">
            <h6 className="fw-bold mb-3 text-dark d-flex align-items-center">
              <AlertTriangle className="me-2 text-danger" size={20} /> Stock Health Ratio
            </h6>
            <div style={{ height: '220px' }}>
              <Pie data={pieChartData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </div>
        </div>
      </div>

      {/* Audit History Movements Table */}
      <div className="card-modern overflow-hidden">
        <div className="card-header-modern d-flex align-items-center">
          <Clock className="me-2 text-primary" size={20} />
          <h6 className="mb-0 fw-bold">Recent Stock Movements Audit Trail</h6>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-4">#ID</th>
                  <th>SKU</th>
                  <th>Warehouse</th>
                  <th>Operation</th>
                  <th>Qty</th>
                  <th>Previous → New</th>
                  <th>User</th>
                  <th className="pe-4">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="8" className="text-center py-4 text-muted">Loading audit records...</td></tr>
                ) : data.recentTransactions.length > 0 ? (
                  data.recentTransactions.map((tx) => (
                    <tr key={tx.id}>
                      <td className="ps-4 fw-semibold text-secondary">#{tx.id}</td>
                      <td><span className="badge bg-secondary badge-pill">{tx.productSku}</span></td>
                      <td className="fw-semibold text-dark">{tx.warehouseName}</td>
                      <td><span className={`badge ${getTxBadgeClass(tx.transactionType)} badge-pill`}>{tx.transactionType}</span></td>
                      <td className="fw-bold text-dark">{tx.quantity}</td>
                      <td className="small text-muted">{tx.previousQuantity} → <strong className="text-dark">{tx.newQuantity}</strong></td>
                      <td className="small">{tx.performedBy}</td>
                      <td className="pe-4 small text-muted">{new Date(tx.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="8" className="text-center py-4 text-muted">No stock transactions recorded yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
