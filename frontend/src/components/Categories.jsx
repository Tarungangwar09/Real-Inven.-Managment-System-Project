import React, { useState, useEffect } from 'react';
import { categoryService } from '../services/api';
import { Tag, Plus } from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [formError, setFormError] = useState('');

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await categoryService.getAll();
      setCategories(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await categoryService.create(formData);
      setShowModal(false);
      setFormData({ name: '', description: '' });
      fetchCategories();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to create category');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <div>
          <h2 className="fw-bold mb-0">Category Management</h2>
          <small className="text-muted">Classify products into logical business categories</small>
        </div>
        <button className="btn btn-primary d-flex align-items-center" onClick={() => setShowModal(true)}>
          <Plus className="me-1" size={18} /> Add Category
        </button>
      </div>

      <div className="row g-3">
        {loading ? (
          <div className="col-12 text-center py-4">Loading categories...</div>
        ) : categories.length > 0 ? (
          categories.map((c) => (
            <div key={c.id} className="col-md-4">
              <div className="card border-0 shadow-sm h-100 p-3">
                <div className="d-flex align-items-center mb-2">
                  <Tag className="text-primary me-2" size={20} />
                  <h5 className="fw-bold mb-0">{c.name}</h5>
                </div>
                <p className="text-muted small mb-0">{c.description || 'No description provided.'}</p>
                <div className="mt-3 pt-2 border-top text-end">
                  <small className="text-muted">Category ID: #{c.id}</small>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-4 text-muted">No categories created yet</div>
        )}
      </div>

      {/* Add Category Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title"><Tag className="me-2" size={20} />Add Category</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleAddCategory}>
                <div className="modal-body">
                  {formError && <div className="alert alert-danger">{formError}</div>}
                  <div className="mb-3">
                    <label className="form-label">Category Name</label>
                    <input type="text" className="form-control" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Electronics" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" rows="2" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Electronic gadgets and devices"></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Category</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
