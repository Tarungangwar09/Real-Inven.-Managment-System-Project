import React, { useState, useEffect } from 'react';
import { inventoryService } from '../services/api';
import { Layers, AlertTriangle, Filter } from 'lucide-react';

const InventoryStock = () => {
  const [inventoryList, setInventoryList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterLowStock, setFilterLowStock] = useState(false);

  const fetchInventory = async (lowStockOnly = false) => {
    setLoading(true);
    try {
      const res = lowStockOnly ? await inventoryService.getLowStock() : await inventoryService.getAll();
      setInventoryList(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory(filterLowStock);
  }, [filterLowStock]);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <div>
          <h2 className="fw-bold mb-0">Multi-Warehouse Inventory Stock</h2>
          <small className="text-muted">Real-time stock distribution per warehouse</small>
        </div>
        <button
          className={`btn d-flex align-items-center ${filterLowStock ? 'btn-danger' : 'btn-outline-danger'}`}
          onClick={() => setFilterLowStock(!filterLowStock)}
        >
          <AlertTriangle className="me-1" size={18} />
          {filterLowStock ? 'Showing Low Stock Only (Reset Filter)' : 'Filter Low Stock Items'}
        </button>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Warehouse Name</th>
                  <th>Code</th>
                  <th>Available Quantity</th>
                  <th>Min Threshold</th>
                  <th>Stock Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="8" className="text-center py-4">Loading inventory stock levels...</td></tr>
                ) : inventoryList.length > 0 ? (
                  inventoryList.map((inv) => (
                    <tr key={inv.id}>
                      <td>#{inv.id}</td>
                      <td className="fw-bold">{inv.productName}</td>
                      <td><span className="badge bg-dark">{inv.productSku}</span></td>
                      <td>{inv.warehouseName}</td>
                      <td><span className="badge bg-info text-dark">{inv.warehouseCode}</span></td>
                      <td className="fw-bold fs-5">{inv.quantity}</td>
                      <td>{inv.minimumStockLevel}</td>
                      <td>
                        {inv.isLowStock ? (
                          <span className="badge bg-danger"><AlertTriangle size={12} className="me-1" />LOW STOCK</span>
                        ) : (
                          <span className="badge bg-success">NORMAL</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="8" className="text-center py-4 text-muted">No inventory records found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryStock;
