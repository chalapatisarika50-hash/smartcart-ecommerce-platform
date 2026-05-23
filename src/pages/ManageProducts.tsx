import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, ArrowLeft, ShieldAlert, Package, Layers, X, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { Product, Category } from '../types';

export default function ManageProducts() {
  const { user, navigateTo, showToast } = useApp();

  const [productsList, setProductsList] = useState<Product[]>([]);
  const [categoriesList, setCategoriesList] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Form modals state
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null); // Null means CREATE/ADD form

  // Product Form Field Inputs
  const [formName, setFormName] = useState<string>('');
  const [formBrand, setFormBrand] = useState<string>('');
  const [formCategory, setFormCategory] = useState<string>('');
  const [formPrice, setFormPrice] = useState<string>('');
  const [formDiscount, setFormDiscount] = useState<string>('');
  const [formStock, setFormStock] = useState<string>('');
  const [formImage, setFormImage] = useState<string>('');
  const [formDesc, setFormDesc] = useState<string>('');

  // Category addition
  const [newCategoryInput, setNewCategoryInput] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      showToast('Administrative authorization required.', 'error');
      navigateTo('Home');
      return;
    }
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await apiService.getProducts();
      setProductsList(res.products);
      setCategoriesList(res.categories);
    } catch (e) {
      console.error(e);
      showToast('Failed to pull listed catalog entries.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}" from the store catalog?`)) return;

    try {
      await apiService.deleteProduct(id);
      setProductsList(prev => prev.filter(p => p.id !== id));
      showToast(`Product "${name}" deleted successfully.`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Deletion failed.', 'error');
    }
  };

  const handleOpenAddForm = () => {
    setEditingId(null);
    setFormName('');
    setFormBrand('');
    setFormCategory(categoriesList[0]?.categoryName || 'Electronics');
    setFormPrice('99.99');
    setFormDiscount('');
    setFormStock('10');
    setFormImage('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80');
    setFormDesc('');
    setShowEditModal(true);
  };

  const handleOpenEditForm = (prod: Product) => {
    setEditingId(prod.id);
    setFormName(prod.name);
    setFormBrand(prod.brand);
    setFormCategory(prod.category);
    setFormPrice(prod.price.toString());
    setFormDiscount(prod.discountPrice?.toString() || '');
    setFormStock(prod.stock.toString());
    setFormImage(prod.image);
    setFormDesc(prod.description);
    setShowEditModal(true);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formBrand || !formPrice || !formCategory || formStock === undefined) {
      showToast('Completing necessary product parameters is required.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const payload: any = {
        name: formName,
        brand: formBrand,
        category: formCategory,
        price: parseFloat(formPrice),
        discountPrice: formDiscount ? parseFloat(formDiscount) : undefined,
        stock: parseInt(formStock, 10),
        image: formImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
        description: formDesc
      };

      if (editingId) {
        // Edit flow
        const res = await apiService.updateProduct(editingId, payload);
        showToast('Product listings updated successfully.', 'success');
        setProductsList(prev => prev.map(p => p.id === editingId ? res.product : p));
      } else {
        // Create flow
        const res = await apiService.addProduct(payload);
        showToast('Created database catalog listing successfully!', 'success');
        setProductsList(prev => [...prev, res.product]);
      }

      setShowEditModal(false);
      // Auto refetch to sync any auto categories built
      const synched = await apiService.getProducts();
      setCategoriesList(synched.categories);
    } catch (err: any) {
      showToast(err.message || 'Failed saving product config.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryInput.trim()) return;

    try {
      const cat = await apiService.addCategory(newCategoryInput.trim());
      setCategoriesList(prev => [...prev, cat]);
      setFormCategory(cat.categoryName); // Select it
      setNewCategoryInput('');
      showToast('New department added to store.', 'success');
    } catch (e: any) {
      showToast(e.message || 'Category addition failed.', 'error');
    }
  };

  const handleDeleteCategory = async (id: string, name: string) => {
    if (!window.confirm(`Delete the category department "${name}"? This does not alter products.`)) return;
    try {
      await apiService.deleteCategory(id);
      setCategoriesList(prev => prev.filter(c => c.id !== id));
      showToast('Category deleted successfully.', 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to remove category.', 'error');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-gray-400 font-mono">Fetching catalog inventories...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in space-y-10">
      
      {/* Dynamic Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-805 pb-6">
        <div>
          <button
            onClick={() => navigateTo('AdminDashboard')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Sales control panel</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-gray-100 tracking-tight flex items-center gap-2">
            <Package className="h-7 w-7 text-indigo-500 shrink-0" />
            <span>Manage Products Stock catalog</span>
          </h1>
        </div>

        <button
          onClick={handleOpenAddForm}
          className="px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-550 text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-505/10 self-start sm:self-center"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Product Listing</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
        
        {/* SIDE BAR: CATEGORY DEPARTMENTS MANAGEMENT */}
        <aside className="space-y-6 bg-gray-50/50 dark:bg-gray-900/30 border border-gray-100 dark:border-gray-900 p-5 rounded-2xl">
          <h3 className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-2">
            <Layers className="h-4.5 w-4.5 text-indigo-500" />
            <span>Manage Store Departments</span>
          </h3>

          {/* Quick add category */}
          <form onSubmit={handleAddCategory} className="space-y-2">
            <input
              type="text"
              placeholder="E.g. Sports Gear"
              value={newCategoryInput}
              onChange={(e) => setNewCategoryInput(e.target.value)}
              className="w-full text-xs p-2.5 bg-white dark:bg-gray-950 border border-gray-205 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 dark:text-gray-100 placeholder:opacity-50"
              required
            />
            <button
              type="submit"
              className="w-full h-8 text-xs font-bold bg-gray-100 hover:bg-indigo-600 hover:text-white text-gray-700 dark:bg-gray-900 dark:hover:bg-indigo-500 dark:text-gray-300 rounded-lg transition-colors cursor-pointer"
            >
              Add New Department
            </button>
          </form>

          <div className="h-px bg-gray-200 dark:bg-gray-800" />

          {/* Categories index with trash button */}
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {categoriesList.map((cat) => (
              <div 
                key={cat.id} 
                className="flex items-center justify-between text-xs px-3 py-2 bg-white dark:bg-gray-950 border rounded-xl hover:border-indigo-500/20"
              >
                <span className="font-semibold text-gray-700 dark:text-gray-300 truncate">{cat.categoryName}</span>
                <button
                  onClick={() => handleDeleteCategory(cat.id, cat.categoryName)}
                  type="button"
                  className="p-1 text-gray-400 hover:text-rose-500 rounded hover:bg-rose-50 dark:hover:bg-rose-950/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* PRODUCTS DIRECTORY TABLE/GRID PANEL */}
        <section className="col-span-1 lg:col-span-3">
          {productsList.length === 0 ? (
            <div className="py-20 text-center bg-gray-50 dark:bg-gray-900 border rounded-2xl space-y-2 text-xs">
              <ShieldAlert className="h-8 w-8 text-indigo-500 mx-auto stroke-1" />
              <p className="font-bold text-gray-800 dark:text-gray-200">No products inside store catalog.</p>
              <button onClick={handleOpenAddForm} className="mt-2 text-indigo-600 underline font-semibold">
                Submit your first listing!
              </button>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-500 dark:text-gray-400 font-medium">
                  <thead className="text-[10px] uppercase bg-gray-50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-850 font-extrabold text-gray-450 tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Thumbnail & Details</th>
                      <th className="px-6 py-4">Department</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Stock Quantity</th>
                      <th className="px-6 py-4 text-center">Settings Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-855 select-none text-xs">
                    {productsList.map((prod) => (
                      <tr key={prod.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-all">
                        
                        {/* Detail thumb */}
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-lg border bg-gray-50"
                          />
                          <div className="min-w-0 max-w-[200px]">
                            <h4 className="font-extrabold text-xs text-gray-850 dark:text-gray-150 truncate leading-snug">{prod.name}</h4>
                            <p className="text-[10px] text-gray-400 truncate tracking-wide">Brand: {prod.brand}</p>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-6 py-4">
                          <span className="font-bold text-[10px] tracking-wide uppercase px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100/30 rounded-lg">
                            {prod.category}
                          </span>
                        </td>

                        {/* Pricing */}
                        <td className="px-6 py-4 font-mono font-bold text-gray-900 dark:text-gray-100">
                          {prod.discountPrice ? (
                            <div className="flex flex-col">
                              <span>${prod.discountPrice}</span>
                              <span className="text-[10px] text-slate-400 line-through font-normal">${prod.price}</span>
                            </div>
                          ) : (
                            <span>${prod.price}</span>
                          )}
                        </td>

                        {/* Stock */}
                        <td className="px-6 py-4">
                          {prod.stock > 0 ? (
                            <span className="font-bold text-gray-800 dark:text-gray-200 font-mono">{prod.stock} left</span>
                          ) : (
                            <span className="font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/20 px-2 py-0.5 rounded-lg border border-rose-100/30 uppercase text-[9px]">
                              Out of Stock
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleOpenEditForm(prod)}
                              type="button"
                              className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 rounded-lg transition-colors cursor-pointer"
                              title="Edit config"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(prod.id, prod.name)}
                              type="button"
                              className="p-1.5 text-gray-450 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-955/20 rounded-lg transition-colors cursor-pointer"
                              title="Purge listed item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

      </div>

      {/* EDIT/ADD PRODUCT CONFIG MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl animate-scale-in text-xs">
            
            {/* Modal Head */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-950 border-b flex justify-between items-center text-sm">
              <h3 className="font-extrabold text-gray-950 dark:text-gray-100 uppercase tracking-tight text-xs flex items-center gap-2">
                <Package className="h-4.5 w-4.5 text-indigo-500" />
                <span>{editingId ? 'Modify Sourced Product Listing' : 'Introduce New Store Listing'}</span>
              </h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="p-1 text-gray-400 hover:text-gray-800 rounded-md"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body form */}
            <form onSubmit={handleSubmitForm} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Product Name</label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none dark:text-gray-100"
                    placeholder="E.g. AeroSound Pro Headphones"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Brand manufacturer</label>
                  <input
                    type="text"
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none dark:text-gray-100"
                    placeholder="E.g. AeroSound"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Department category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none dark:text-gray-100"
                  >
                    {categoriesList.map((cat) => (
                      <option key={cat.id} value={cat.categoryName}>
                        {cat.categoryName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Base Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none dark:text-gray-100 font-mono font-bold"
                    placeholder="99.99"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Discount Price ($ - Optional)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formDiscount}
                    onChange={(e) => setFormDiscount(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none dark:text-gray-100 font-mono font-bold"
                    placeholder="Leave empty or set lower amount"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Available stock quantity</label>
                  <input
                    type="number"
                    min="0"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none dark:text-gray-100 font-mono"
                    placeholder="10"
                    required
                  />
                </div>

                <div className="space-y-1 col-span-1 sm:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Product Image URL</label>
                  <input
                    type="url"
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none dark:text-gray-100"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div className="space-y-1 col-span-1 sm:col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Description narrative</label>
                  <textarea
                    rows={4}
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    className="w-full p-3 bg-gray-50 dark:bg-gray-955 border rounded-xl focus:outline-none dark:text-gray-100 resize-none leading-relaxed"
                    placeholder="Specify fine details on durability, performance specs, weights..."
                  />
                </div>

              </div>

              {/* Action operations row */}
              <div className="flex justify-end gap-2.5 pt-4 border-t">
                <button
                  onClick={() => setShowEditModal(false)}
                  type="button"
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 text-gray-750 dark:text-gray-300 font-semibold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold rounded-lg flex items-center gap-1 cursor-pointer disabled:opacity-50 font-sans"
                >
                  <Save className="h-4 w-4" />
                  <span>{editingId ? 'Save Sourced edits' : 'Instantiate Listing'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
