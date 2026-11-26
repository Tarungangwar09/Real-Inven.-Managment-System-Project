import React, { useState, useEffect } from 'react';
import { productService, warehouseService, stockService } from '../services/api';
import { ArrowRightLeft, ArrowDownCircle, ArrowUpCircle, RefreshCw } from 'lucide-react';

const StockOperations = ({ onOperationComplete }) => {
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stock In State
  const [stockIn, setStockIn] = useState({ productId: '', warehouseId: '', quantity: 10 });
  const [inMsg, setInMsg] = useState({ type: '', text: '' });

  // Stock Out State
  const [stockOut, setStockOut] = useState({ productId: '', warehouseId: '', quantity: 5 });
  const [outMsg, setOutMsg] = useState({ type: '', text: '' });

  // Stock Transfer State
  const [transfer, setTransfer] = useState({ productId: '', sourceWarehouseId: '', destinationWarehouseId: '', quantity: 5 });
  const [transferMsg, setTransferMsg] = useState({ type: '', text: '' });

  const loadDropdowns = async () => {
    setLoading(true);
    try {
      const [prodRes, whRes] = await Promise.all([
        productService.getAll(0, 100),
        warehouseService.getAll(),
      ]);

      const prodList = prodRes.data.content || [];
      const whList = whRes.data || [];

      setProducts(prodList);
      setWarehouses(whList);

      if (prodList.length > 0 && whList.length > 0) {
        setStockIn({ productId: prodList[0].id, warehouseId: whList[0].id, quantity: 10 });
        setStockOut({ productId: prodList[0].id, warehouseId: whList[0].id, quantity: 5 });
        setTransfer({
          productId: prodList[0].id,
          sourceWarehouseId: whList[0].id,
          destinationWarehouseId: whList.length > 1 ? whList[1].id : whList[0].id,
          quantity: 5,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDropdowns();
  }, []);

  const handleStockInSubmit = async (e) => {
    e.preventDefault();
    setInMsg({ type: '', text: '' });
    try {
      await stockService.stockIn({
        productId: parseInt(stockIn.productId),
        warehouseId: parseInt(stockIn.warehouseId),
        quantity: parseInt(stockIn.quantity),
      });
      setInMsg({ type: 'success', text: 'Stock In operation successful!' });
      if (onOperationComplete) onOperationComplete();
    } catch (err) {
      setInMsg({ type: 'danger', text: err.response?.data?.message || 'Stock In failed' });
    }
  };

  const handleStockOutSubmit = async (e) => {
    e.preventDefault();
    setOutMsg({ type: '', text: '' });
    try {
      await stockService.stockOut({
        productId: parseInt(stockOut.productId),
        warehouseId: parseInt(stockOut.warehouseId),
        quantity: parseInt(stockOut.quantity),
      });
      setOutMsg({ type: 'success', text: 'Stock Out operation successful!' });
      if (onOperationComplete) onOperationComplete();
    } catch (err) {
      setOutMsg({ type: 'danger', text: err.response?.data?.message || 'Stock Out failed' });
    }
  };

  const handleTransferSubmit = async (e) => {
    e.preventDefault();
    setTransferMsg({ type: '', text: '' });
    try {
      await stockService.stockTransfer({
        productId: parseInt(transfer.productId),
        sourceWarehouseId: parseInt(transfer.sourceWarehouseId),
        destinationWarehouseId: parseInt(transfer.destinationWarehouseId),
        quantity: parseInt(transfer.quantity),
      });
      setTransferMsg({ type: 'success', text: 'Stock Transfer operation successful across warehouses!' });
      if (onOperationComplete) onOperationComplete();
    } catch (err) {
      setTransferMsg({ type: 'danger', text: err.response?.data?.message || 'Stock Transfer failed' });
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <div>
          <h2 className="fw-bold mb-0">Stock Operations</h2>
          <small className="text-muted">Perform receiving, removals, and multi-warehouse transfers</small>
        </div>
      </div>

      <div className="row g-4">
        {/* Stock In Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0 d-flex align-items-center"><ArrowDownCircle className="me-2" size={20} />Stock In (Receive)</h5>
            </div>
            <div className="card-body">
              {inMsg.text && <div className={`alert alert-${inMsg.type} p-2 small`}>{inMsg.text}</div>}
              <form onSubmit={handleStockInSubmit}>
                <div className="mb-3">
                  <label className="form-label">Product</label>
                  <select className="form-select" value={stockIn.productId} onChange={(e) => setStockIn({ ...stockIn, productId: e.target.value })} required>
                    {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Warehouse</label>
                  <select className="form-select" value={stockIn.warehouseId} onChange={(e) => setStockIn({ ...stockIn, warehouseId: e.target.value })} required>
                    {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name} ({w.code})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Quantity</label>
                  <input type="number" className="form-control" min="1" value={stockIn.quantity} onChange={(e) => setStockIn({ ...stockIn, quantity: e.target.value })} required />
                </div>
                <button type="submit" className="btn btn-success w-100 fw-bold">Receive Stock</button>
              </form>
            </div>
          </div>
        </div>

        {/* Stock Out Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-warning text-dark">
              <h5 className="mb-0 d-flex align-items-center"><ArrowUpCircle className="me-2" size={20} />Stock Out (Remove)</h5>
            </div>
            <div className="card-body">
              {outMsg.text && <div className={`alert alert-${outMsg.type} p-2 small`}>{outMsg.text}</div>}
              <form onSubmit={handleStockOutSubmit}>
                <div className="mb-3">
                  <label className="form-label">Product</label>
                  <select className="form-select" value={stockOut.productId} onChange={(e) => setStockOut({ ...stockOut, productId: e.target.value })} required>
                    {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Warehouse</label>
                  <select className="form-select" value={stockOut.warehouseId} onChange={(e) => setStockOut({ ...stockOut, warehouseId: e.target.value })} required>
                    {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name} ({w.code})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Quantity</label>
                  <input type="number" className="form-control" min="1" value={stockOut.quantity} onChange={(e) => setStockOut({ ...stockOut, quantity: e.target.value })} required />
                </div>
                <button type="submit" className="btn btn-warning w-100 fw-bold">Remove Stock</button>
              </form>
            </div>
          </div>
        </div>

        {/* Stock Transfer Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0 d-flex align-items-center"><ArrowRightLeft className="me-2" size={20} />Stock Transfer</h5>
            </div>
            <div className="card-body">
              {transferMsg.text && <div className={`alert alert-${transferMsg.type} p-2 small`}>{transferMsg.text}</div>}
              <form onSubmit={handleTransferSubmit}>
                <div className="mb-3">
                  <label className="form-label">Product</label>
                  <select className="form-select" value={transfer.productId} onChange={(e) => setTransfer({ ...transfer, productId: e.target.value })} required>
                    {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">From (Source Warehouse)</label>
                  <select className="form-select" value={transfer.sourceWarehouseId} onChange={(e) => setTransfer({ ...transfer, sourceWarehouseId: e.target.value })} required>
                    {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name} ({w.code})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">To (Destination Warehouse)</label>
                  <select className="form-select" value={transfer.destinationWarehouseId} onChange={(e) => setTransfer({ ...transfer, destinationWarehouseId: e.target.value })} required>
                    {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name} ({w.code})</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Transfer Quantity</label>
                  <input type="number" className="form-control" min="1" value={transfer.quantity} onChange={(e) => setTransfer({ ...transfer, quantity: e.target.value })} required />
                </div>
                <button type="submit" className="btn btn-primary w-100 fw-bold">Transfer Stock</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockOperations;
