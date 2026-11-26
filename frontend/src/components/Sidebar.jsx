import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Boxes, LayoutDashboard, Package, Warehouse, 
  Tag, Layers, ArrowRightLeft, FileText, LogIn, LogOut, User, ShieldCheck 
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onOpenLogin }) => {
  const { user, isLoggedIn, logout } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products Catalog', icon: Package },
    { id: 'warehouses', label: 'Warehouses', icon: Warehouse },
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'inventory', label: 'Inventory Stock', icon: Layers },
    { id: 'stock-ops', label: 'Stock Operations', icon: ArrowRightLeft },
    { id: 'reports', label: 'Reports & Analytics', icon: FileText },
  ];

  return (
    <div className="sidebar-container d-flex flex-column flex-shrink-0 p-3 text-white" style={{ width: '270px', minHeight: '100vh' }}>
      {/* Brand Header */}
      <div className="sidebar-brand d-flex align-items-center mb-4">
        <div className="bg-primary p-2 rounded-3 me-2 d-flex align-items-center justify-content-center shadow">
          <Boxes className="text-white" size={24} />
        </div>
        <div>
          <span className="fs-6 fw-bold tracking-wide d-block">RETAIL INVENTORY</span>
          <small className="text-muted" style={{ fontSize: '0.72rem' }}>P_022 System v1.0</small>
        </div>
      </div>

      {/* Navigation Links */}
      <ul className="nav flex-column mb-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <li key={item.id} className="nav-item">
              <button
                className={`nav-link-custom w-100 border-0 ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon className="me-3" size={19} />
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* User Profile Footer Card */}
      <div className="mt-auto pt-3 border-top border-secondary border-opacity-25">
        <div className="bg-dark bg-opacity-50 p-3 rounded-3 border border-secondary border-opacity-25">
          <div className="d-flex align-items-center mb-2">
            <div className="bg-indigo p-2 rounded-circle me-2 bg-primary bg-opacity-25 text-primary">
              <User size={20} />
            </div>
            <div className="overflow-hidden">
              <div className="fw-bold text-truncate text-white small">{isLoggedIn ? user?.username : 'Guest User'}</div>
              <span className={`badge ${isLoggedIn ? 'bg-success' : 'bg-secondary'} badge-pill`}>
                <ShieldCheck size={10} className="me-1" />
                {isLoggedIn ? user?.role : 'Logged Out'}
              </span>
            </div>
          </div>
          {isLoggedIn ? (
            <button className="btn btn-outline-danger btn-sm w-100 mt-2 d-flex align-items-center justify-content-center rounded-2 fw-semibold" onClick={logout}>
              <LogOut className="me-1" size={14} /> Logout
            </button>
          ) : (
            <button className="btn btn-primary btn-sm w-100 mt-2 d-flex align-items-center justify-content-center rounded-2 fw-semibold" onClick={onOpenLogin}>
              <LogIn className="me-1" size={14} /> Login to System
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
