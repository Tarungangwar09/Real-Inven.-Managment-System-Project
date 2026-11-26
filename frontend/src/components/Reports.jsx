import React from 'react';
import { FileText, AlertTriangle, Clock } from 'lucide-react';

const Reports = ({ setActiveTab }) => {
  return (
    <div>
      <div className="pb-2 mb-4 border-bottom">
        <h2 className="fw-bold mb-0">System Reports Summary</h2>
        <small className="text-muted">Exportable and printable inventory management reports</small>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 text-center h-100">
            <FileText size={48} className="text-primary mx-auto mb-3" />
            <h5 className="fw-bold">Full Inventory Report</h5>
            <p className="text-muted small">View comprehensive multi-warehouse stock breakdown by product SKU and location.</p>
            <button className="btn btn-outline-primary mt-auto" onClick={() => setActiveTab('inventory')}>
              View Report
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 text-center h-100">
            <AlertTriangle size={48} className="text-danger mx-auto mb-3" />
            <h5 className="fw-bold">Low Stock Warning Report</h5>
            <p className="text-muted small">View products whose available stock is below their minimum reorder threshold.</p>
            <button className="btn btn-outline-danger mt-auto" onClick={() => setActiveTab('inventory')}>
              View Low Stock Report
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 text-center h-100">
            <Clock size={48} className="text-info mx-auto mb-3" />
            <h5 className="fw-bold">Audit History Report</h5>
            <p className="text-muted small">View complete historical audit trails of Stock In, Stock Out, and Stock Transfer operations.</p>
            <button className="btn btn-outline-info mt-auto" onClick={() => setActiveTab('dashboard')}>
              View Audit Trails
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
