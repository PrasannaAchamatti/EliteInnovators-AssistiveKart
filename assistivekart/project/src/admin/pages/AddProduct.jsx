import React, { useState } from 'react';
import { dashboardApi } from '../services/api';
import { ArrowLeft, Save, Upload, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: 1, // Default fallback
    imageUrl: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.stock) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const productPayload = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock, 10),
        subCategory: { id: parseInt(formData.categoryId, 10) },
        images: formData.imageUrl ? [{ imageUrl: formData.imageUrl, isPrimary: true }] : []
      };

      await dashboardApi.createProduct(productPayload);
      toast.success('Product created successfully!');
      navigate('/admin/products');
    } catch (error) {
      toast.error('Failed to create product.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full border border-gray-200 hover:bg-gray-50 transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Add New Product</h1>
          <p className="text-gray-500 mt-1">Create a new product listing in your catalog.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 space-y-6 bg-white/60">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Basic Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                <input 
                  type="text" name="name" value={formData.name} onChange={handleChange} required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  placeholder="e.g. Ergonomic Wheelchair"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  name="description" value={formData.description} onChange={handleChange} rows={5}
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none"
                  placeholder="Describe the product details..."
                />
              </div>
            </div>
          </div>

          <div className="glass-card p-6 space-y-6 bg-white/60">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Pricing & Inventory</h3>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                <input 
                  type="number" name="price" value={formData.price} onChange={handleChange} min="0" step="0.01" required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Initial Stock *</label>
                <input 
                  type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  placeholder="e.g. 50"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Organization & Media */}
        <div className="space-y-6">
          <div className="glass-card p-6 space-y-6 bg-white/60">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Organization</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category (ID)</label>
              <input 
                type="number" name="categoryId" value={formData.categoryId} onChange={handleChange} min="1"
                className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
              />
              <p className="text-xs text-gray-500 mt-2">Enter the ID of the SubCategory mapping.</p>
            </div>
          </div>

          <div className="glass-card p-6 space-y-6 bg-white/60">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Product Image</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input 
                type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange}
                className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all mb-4"
                placeholder="https://example.com/image.jpg"
              />
              
              <div className="w-full aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 overflow-hidden">
                {formData.imageUrl ? (
                  <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.target.style.display='none'; }}/>
                ) : (
                  <>
                    <Upload size={32} className="mb-2 text-gray-300" />
                    <span className="text-xs font-medium">Image Preview</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-teal-500/20 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <><Save size={20} /> Save Product</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
