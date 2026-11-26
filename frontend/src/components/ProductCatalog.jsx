import React, { useState, useEffect } from 'react';
import { productService, categoryService } from '../services/api';
import { Package, Plus, Search, Trash2, RefreshCw } from 'lucide-react';

const ProductCatalog = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal Form State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: '',
    description: '',
    categoryId: '',
    status: 'ACTIVE',
  });
  const [formError, setFormError] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getAll();
      setProducts(res.data.content || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await categoryService.getAll();
      const catList = res.data || [];
      setCategories(catList);
      if (catList.length > 0) {
        setFormData((prev) => ({
          ...prev,
          categoryId: prev.categoryId || catList[0].id,
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const openAddProductModal = async () => {
    await fetchCategories();
    setShowModal(true);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return fetchProducts();
    setLoading(true);
    try {
      const res = await productService.search(searchQuery);
      setProducts(res.data.content || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!formData.categoryId) {
      setFormError('Please select or create a category first.');
      return;
    }
    try {
      await productService.create({
        ...formData,
        price: parseFloat(formData.price),
        categoryId: parseInt(formData.categoryId),
      });
      setShowModal(false);
      setFormData({ name: '', sku: '', price: '', description: '', categoryId: categories[0]?.id || '', status: 'ACTIVE' });
      fetchProducts();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to create product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await productService.delete(id);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <div>
          <h2 className="fw-bold mb-0">Product Catalog</h2>
          <small className="text-muted">Manage items, prices, SKUs, and categories</small>
        </div>
        <button className="btn btn-primary d-flex align-items-center" onClick={openAddProductModal}>
          <Plus className="me-1" size={18} /> Add New Product
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="card border-0 shadow-sm p-3 mb-4">
        <form onSubmit={handleSearch} className="row g-2">
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text bg-white"><Search size={18} /></span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search product by name or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-outline-primary w-100">Search</button>
          </div>
          <div className="col-md-2">
            <button type="button" className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center" onClick={() => { setSearchQuery(''); fetchProducts(); }}>
              <RefreshCw className="me-1" size={16} /> Reset
            </button>
          </div>
        </form>
      </div>

      {/* Product Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>SKU</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price (₹)</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7" className="text-center py-4">Loading product catalog...</td></tr>
                ) : products.length > 0 ? (
                  products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td><span className="badge bg-secondary">{p.sku}</span></td>
                      <td className="fw-bold">{p.name}</td>
                      <td>{p.categoryName}</td>
                      <td className="fw-semibold">₹{p.price}</td>
                      <td><span className="badge bg-success">{p.status}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-danger" title="Delete Product" onClick={() => handleDeleteProduct(p.id)}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7" className="text-center py-4 text-muted">No products found in catalog</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title"><Package className="me-2" size={20} />Add New Product</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleAddProduct}>
                <div className="modal-body">
                  {formError && <div className="alert alert-danger">{formError}</div>}
                  <div className="mb-3">
                    <label className="form-label">Product Name</label>
                    <input type="text" className="form-control" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. ASUS LAPTOP" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">SKU (Stock Keeping Unit)</label>
                    <input type="text" className="form-control" required value={formData.sku} onChange={(e) => setFormData({ ...formData, sku: e.target.value })} placeholder="e.g. LAP-100" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Price (₹)</label>
                    <input type="number" step="0.01" className="form-control" required value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} placeholder="100000" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                      required
                    >
                      {categories.length > 0 ? (
                        categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))
                      ) : (
                        <option value="">No categories found (Please add a Category first)</option>
                      )}
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={categories.length === 0}>Save Product</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCatalog;
