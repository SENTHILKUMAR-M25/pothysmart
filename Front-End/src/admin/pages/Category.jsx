import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, Pencil, Image as ImageIcon, Loader2, Search } from "lucide-react";

const CategoryAdmin = () => {
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    image: null,
  });

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/category");
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, name: e.target.value });
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, image: file });
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("name", form.name);
    if (form.image) data.append("image", form.image);

    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/category/${editId}`, data);
      } else {
        await axios.post("http://localhost:5000/api/category/create", data);
      }
      closeModal();
      fetchCategories();
    } catch (err) {
      alert("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      await axios.delete(`http://localhost:5000/api/category/${id}`);
      fetchCategories();
    }
  };

  const handleEdit = (cat) => {
    setIsEdit(true);
    setEditId(cat._id);
    setForm({ name: cat.name, image: null });
    setPreview(`http://localhost:5000/uploads/${cat.image}`);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setIsEdit(false);
    setEditId(null);
    setForm({ name: "", image: null });
    setPreview(null);
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen font-sans">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Category Management</h2>
          <p className="text-slate-500 text-sm">Organize and manage your store product departments</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setOpen(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl shadow-lg shadow-red-900/20 flex items-center justify-center gap-2 font-bold transition-all"
        >
          <Plus size={20} /> Add New Category
        </motion.button>
      </div>

      {/* SEARCH & FILTER BAR (UI Mock) */}
      <div className="bg-white p-4 rounded-t-xl border-x border-t border-slate-200 flex items-center px-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search categories..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20"
          />
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="overflow-hidden bg-white shadow-xl shadow-slate-200/60 rounded-b-xl border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Department ID</th>
              <th className="p-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Visual</th>
              <th className="p-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Category Name</th>
              <th className="p-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories.map((cat) => (
              <tr key={cat._id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="p-4 px-6 font-mono text-sm text-slate-400">#{cat.categoryId || cat._id.slice(-6)}</td>
                <td className="p-4 px-6">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                    <img
                      src={`http://localhost:5000/uploads/${cat.image}`}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </td>
                <td className="p-4 px-6">
                  <span className="font-bold text-slate-700">{cat.name}</span>
                </td>
                <td className="p-4 px-6">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(cat)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL OVERLAY */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h2 className="text-xl font-black text-slate-800">
                  {isEdit ? "Modify Category" : "New Category"}
                </h2>
                <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Category Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Fresh Vegetables"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-600 outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Category Image</label>
                  <div className="relative group border-2 border-dashed border-slate-200 rounded-xl p-4 hover:border-red-400 transition-colors">
                    <input
                      type="file"
                      onChange={handleFile}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    {preview ? (
                      <div className="relative h-32 w-full rounded-lg overflow-hidden">
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ImageIcon className="text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-4 text-slate-400">
                        <Plus size={32} className="mb-2" />
                        <span className="text-sm font-medium">Click to upload image</span>
                      </div>
                    )}
                  </div>
                </div>

                <motion.button
                  disabled={loading}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                    loading ? "bg-slate-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700 shadow-red-900/20"
                  }`}
                >
                  {loading ? <Loader2 className="animate-spin" /> : isEdit ? "Update Category" : "Save Department"}
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryAdmin;