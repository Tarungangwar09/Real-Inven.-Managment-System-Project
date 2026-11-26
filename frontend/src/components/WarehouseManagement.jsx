import React, { useState, useEffect } from 'react';
import { warehouseService } from '../services/api';
import { Warehouse, Plus, MapPin, UserCheck, Edit, Trash2 } from 'lucide-react';

const WarehouseManagement = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add / Edit Modal State
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: '',
    city: '',
    state: '',
    manager: '',
    status: 'ACTIVE',
  });
  const [formError, setFormError] = useState('');

  const fetchWarehouses = async () => {
    setLoading(true);
    try {
      const res = await warehouseService.getAll();
      setWarehouses(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const openAddModal = () => {
    setEditId(null);
    setFormData({ name: '', code: '', address: '', city: '', state: '', manager: '', status: 'ACTIVE' });
    setFormError('');
    setShowModal(true);
  };

  const openEditModal = (w) => {
    setEditId(w.id);
    setFormData({
      name: w.name || '',
      code: w.code || '',
      address: w.address || '',
      city: w.city || '',
      state: w.state || '',
      manager: w.manager || '',
      status: w.status || 'ACTIVE',
    });
    setFormError('');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      if (editId) {
        // Update existing warehouse
        await warehouseService.update(editId, formData);
      } else {
        // Create new warehouse
        await warehouseService.create(formData);
      }
      setShowModal(false);
      fetchWarehouses();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save warehouse');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this warehouse?')) return;
    try {
      await warehouseService.delete(id);
      fetchWarehouses();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete warehouse');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <div>
          <h2 className="fw-bold mb-0">Warehouse Management</h2>
          <small className="text-muted">Manage and update multi-warehouse fulfillment locations</small>
        </div>
        <button className="btn btn-primary d-flex align-items-center" onClick={openAddModal}>
          <Plus className="me-1" size={18} /> Add Warehouse
        </button>
      </div>

      <div className="row g-3">
        {loading ? (
          <div className="col-12 text-center py-4">Loading warehouses...</div>
        ) : warehouses.length > 0 ? (
          warehouses.map((w) => (
            <div key={w.id} className="col-md-4">
              <div className="card border-0 shadow-sm h-100 p-3 card-modern">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className="d-flex align-items-center">
                    <Warehouse className="text-primary me-2" size={24} />
                    <h5 className="fw-bold mb-0">{w.name}</h5>
                  </div>
                  <span className="badge bg-primary badge-pill">{w.code}</span>
                </div>
                <hr className="my-2" />
                <div className="small text-muted mb-2">
                  <MapPin className="me-1" size={14} /> Location: {w.city || 'N/A'}, {w.state || 'N/A'}
                </div>
                <div className="small text-muted mb-3">
                  <UserCheck className="me-1" size={14} /> Manager: {w.manager || 'Unassigned'}
                </div>
                <div className="d-flex justify-content-between align-items-center mt-auto pt-2 border-top">
                  <span className={`badge ${w.status === 'ACTIVE' ? 'bg-success' : 'bg-secondary'} badge-pill`}>
                    {w.status}
                  </span>
                  <div>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      title="Edit Warehouse"
                      onClick={() => openEditModal(w)}
                    >
                      <Edit size={14} className="me-1" /> Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      title="Delete Warehouse"
                      onClick={() => handleDelete(w.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-4 text-muted">No warehouses registered yet</div>
        )}
      </div>

      {/* Add / Edit Warehouse Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title d-flex align-items-center">
                  <Warehouse className="me-2" size={20} />
                  {editId ? 'Edit Warehouse' : 'Add Warehouse'}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {formError && <div className="alert alert-danger">{formError}</div>}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Warehouse Name</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Delhi Warehouse"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Warehouse Code</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="e.g. DEL-01"
                    />
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">City</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Delhi"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">State</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        placeholder="Delhi"
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Manager Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.manager}
                      onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                      placeholder="e.g. Amit Sharma"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      className="form-select"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    >
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="INACTIVE">INACTIVE</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary fw-bold">
                    {editId ? 'Update Warehouse' : 'Save Warehouse'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WarehouseManagement;
