import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProductCatalog from './components/ProductCatalog';
import WarehouseManagement from './components/WarehouseManagement';
import Categories from './components/Categories';
import InventoryStock from './components/InventoryStock';
import StockOperations from './components/StockOperations';
import Reports from './components/Reports';
import LoginModal from './components/LoginModal';
import 'bootstrap/dist/css/bootstrap.min.css';

function MainLayout() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="d-flex">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenLogin={() => setIsLoginOpen(true)}
      />
      <main className="flex-grow-1 p-4 bg-light" style={{ minHeight: '100vh', overflowY: 'auto' }}>
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'products' && <ProductCatalog />}
        {activeTab === 'warehouses' && <WarehouseManagement />}
        {activeTab === 'categories' && <Categories />}
        {activeTab === 'inventory' && <InventoryStock />}
        {activeTab === 'stock-ops' && <StockOperations onOperationComplete={() => setActiveTab('inventory')} />}
        {activeTab === 'reports' && <Reports setActiveTab={setActiveTab} />}
      </main>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}

export default App;
