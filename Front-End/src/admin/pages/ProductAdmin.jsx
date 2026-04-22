// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Plus, X, Trash2, Pencil, Image as ImageIcon,
//   Loader2, Search, IndianRupee, Package, Tag
// } from "lucide-react";

// const ProductAdmin = () => {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [editId, setEditId] = useState(null);
//   const [preview, setPreview] = useState(null);

//   const [form, setForm] = useState({
//     name: "",
//     weight: "",
//     stock: "",
//     marketPrice: "",
//     currentPrice: "",
//     category: "",
//     image: null,
//   });

//   const fetchProducts = async () => {
//     const res = await axios.get("http://localhost:5000/api/product");
//     setProducts(res.data);
//   };

//   const fetchCategories = async () => {
//     const res = await axios.get("http://localhost:5000/api/category");
//     setCategories(res.data);
//   };

//   useEffect(() => {
//     fetchProducts();
//     fetchCategories();
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleFile = (e) => {
//     const file = e.target.files[0];
//     setForm({ ...form, image: file });
//     if (file) setPreview(URL.createObjectURL(file));
//   };

//   const closeModal = () => {
//     setOpen(false);
//     setIsEdit(false);
//     setEditId(null);
//     setPreview(null);
//     setForm({
//       name: "", weight: "", stock: "", marketPrice: "",
//       currentPrice: "", category: "", image: null,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const data = new FormData();
//     Object.keys(form).forEach((key) => {
//       if (form[key] !== null) data.append(key, form[key]);
//     });

//     try {
//       if (isEdit) {
//         await axios.put(`http://localhost:5000/api/product/${editId}`, data);
//       } else {
//         await axios.post("http://localhost:5000/api/product/create", data);
//       }
//       closeModal();
//       fetchProducts();
//     } catch (err) {
//       alert("Operation failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this product permanently?")) {
//       await axios.delete(`http://localhost:5000/api/product/${id}`);
//       fetchProducts();
//     }
//   };

//   const handleEdit = (p) => {
//     setIsEdit(true);
//     setEditId(p._id);
//     setForm({
//       name: p.name,
//       weight: p.weight,
//       stock: p.stock,
//       marketPrice: p.marketPrice,
//       currentPrice: p.currentPrice,
//       category: p.category?._id || "",
//       image: null,
//     });
//     setPreview(`http://localhost:5000/uploads/${p.image}`);
//     setOpen(true);
//   };

//   return (
//     <div className="p-8 bg-slate-50 min-h-screen">
//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
//         <div>
//           <h2 className="text-2xl font-black text-slate-800 tracking-tight">Inventory Management</h2>
//           <p className="text-slate-500 text-sm">Control your stock levels and pricing</p>
//         </div>

//         <button
//           onClick={() => setOpen(true)}
//           className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl shadow-lg shadow-red-900/20 flex items-center justify-center gap-2 font-bold transition-all"
//         >
//           <Plus size={20} /> Add Product
//         </button>
//       </div>

//       {/* TABLE */}
//       <div className="overflow-hidden bg-white shadow-xl shadow-slate-200/60 rounded-xl border border-slate-200">
//         <table className="w-full text-left border-collapse">
//           <thead>
//             <tr className="bg-slate-50 border-b border-slate-200">
//               <th className="p-4 px-6 text-xs font-bold uppercase text-slate-500">ID</th>
//               <th className="p-4 px-6 text-xs font-bold uppercase text-slate-500">Product</th>
//               <th className="p-4 px-6 text-xs font-bold uppercase text-slate-500">Category</th>
//               <th className="p-4 px-6 text-xs font-bold uppercase text-slate-500">Stock</th>
//               <th className="p-4 px-6 text-xs font-bold uppercase text-slate-500">Price</th>
//               <th className="p-4 px-6 text-xs font-bold uppercase text-slate-500 text-right">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100">
//             {products.map((p) => (
//               <tr key={p._id} className="hover:bg-slate-50/50 transition-colors">
//                 <td className="p-4 px-6 font-mono text-xs text-slate-400">#{p.productId}</td>
//                 <td className="p-4 px-6">
//                   <div className="flex items-center gap-3">
//                     <img
//                       src={`http://localhost:5000/uploads/${p.image}`}
//                       className="w-10 h-10 rounded-lg object-cover border border-slate-200"
//                     />
//                     <div className="flex flex-col">
//                       <span className="font-bold text-slate-700">{p.name}</span>
//                       <span className="text-[10px] text-slate-400 uppercase">
//                         {Array.isArray(p.weight)
//                           ? p.weight.join(", ")
//                           : p.weight}
//                       </span>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="p-4 px-6">
//                   <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium capitalize">
//                     {p.category?.name || "Uncategorized"}
//                   </span>
//                 </td>
//                 <td className="p-4 px-6">
//                   <div className={`text-sm font-bold ${p.stock < 10 ? 'text-red-500' : 'text-slate-600'}`}>
//                     {p.stock} <span className="text-[10px] font-normal text-slate-400">units</span>
//                   </div>
//                 </td>
//                 <td className="p-4 px-6">
//                   <div className="flex flex-col text-sm">
//                     <span className="font-bold text-green-600">₹{p.currentPrice}</span>
//                     <span className="text-[10px] text-slate-400 line-through">₹{p.marketPrice}</span>
//                   </div>
//                 </td>
//                 <td className="p-4 px-6 text-right">
//                   <div className="flex justify-end gap-2">
//                     <button onClick={() => handleEdit(p)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
//                       <Pencil size={18} />
//                     </button>
//                     <button onClick={() => handleDelete(p._id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
//                       <Trash2 size={18} />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* MODAL */}
//       <AnimatePresence>
//         {open && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//             <motion.div
//               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               onClick={closeModal} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
//             />

//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
//               className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden"
//             >
//               <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
//                 <h2 className="text-xl font-black text-slate-800">{isEdit ? "Update Product" : "New Product"}</h2>
//                 <button onClick={closeModal} className="text-slate-400 hover:text-slate-600"><X /></button>
//               </div>

//               <form onSubmit={handleSubmit} className="p-6 space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   {/* Basic Info */}
//                   <div className="col-span-2">
//                     <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Product Name</label>
//                     <input name="name" value={form.name} onChange={handleChange} className="w-full p-3 border border-slate-200 rounded-xl focus:border-red-500 outline-none" required />
//                   </div>

//                   <div>
//                     <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Weight / Volume</label>
//                     <input name="weight" value={form.weight} onChange={handleChange} placeholder="50g, 100g, 500g" className="w-full p-3 border border-slate-200 rounded-xl outline-none" />
//                   </div>

//                   <div>
//                     <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Category</label>
//                     <select name="category" value={form.category} onChange={handleChange} className="w-full p-3 border border-slate-200 rounded-xl outline-none bg-white" required>
//                       <option value="">Select Category</option>
//                       {categories.map((c) => (<option key={c._id} value={c._id}>{c.name}</option>))}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Stock Quantity</label>
//                     <input name="stock" type="number" value={form.stock} onChange={handleChange} className="w-full p-3 border border-slate-200 rounded-xl outline-none" required />
//                   </div>

//                   <div>
//                     <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Market Price (MRP)</label>
//                     <input name="marketPrice" type="number" value={form.marketPrice} onChange={handleChange} className="w-full p-3 border border-slate-200 rounded-xl outline-none" required />
//                   </div>

//                   <div className="col-span-2 md:col-span-1">
//                     <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Our Price (Offer Price)</label>
//                     <input name="currentPrice" type="number" value={form.currentPrice} onChange={handleChange} className="w-full p-3 border border-slate-200 rounded-xl border-green-200 bg-green-50 outline-none" required />
//                   </div>

//                   {/* Image Upload */}
//                   <div className="col-span-2">
//                     <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Product Image</label>
//                     <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 hover:border-red-400 transition-all flex items-center gap-4">
//                       <input type="file" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
//                       {preview ? (
//                         <img src={preview} className="w-20 h-20 object-cover rounded-lg border" alt="preview" />
//                       ) : (
//                         <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400"><ImageIcon size={32} /></div>
//                       )}
//                       <div className="text-slate-400 text-sm font-medium">Click to upload image</div>
//                     </div>
//                   </div>
//                 </div>

//                 <button
//                   disabled={loading}
//                   className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${loading ? "bg-slate-400" : "bg-red-600 hover:bg-red-700 shadow-red-900/20"
//                     }`}
//                 >
//                   {loading ? <Loader2 className="animate-spin" /> : isEdit ? "Update Product" : "Save Product"}
//                 </button>
//               </form>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default ProductAdmin;





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Plus, X, Trash2, Pencil, Image as ImageIcon,
//   Loader2, IndianRupee, Package, Tag, PlusCircle
// } from "lucide-react";

// const ProductAdmin = () => {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [editId, setEditId] = useState(null);
//   const [preview, setPreview] = useState(null);

//   // Main Form State
//   const [form, setForm] = useState({
//     name: "",
//     category: "",
//     image: null,
//     variants: [] // Array of {weight, stock, marketPrice, currentPrice}
//   });

//   // Local state for the variant being typed
//   const [currentVariant, setCurrentVariant] = useState({
//     weight: "", stock: "", marketPrice: "", currentPrice: ""
//   });

//   const fetchProducts = async () => {
//     const res = await axios.get("http://localhost:5000/api/product");
//     setProducts(res.data);
//   };

//   const fetchCategories = async () => {
//     const res = await axios.get("http://localhost:5000/api/category");
//     setCategories(res.data);
//   };

//   useEffect(() => {
//     fetchProducts();
//     fetchCategories();
//   }, []);

//   const handleAddVariant = () => {
//     if (!currentVariant.weight || !currentVariant.currentPrice) return;
//     setForm({ ...form, variants: [...form.variants, currentVariant] });
//     setCurrentVariant({ weight: "", stock: "", marketPrice: "", currentPrice: "" });
//   };

//   const removeVariant = (index) => {
//     const filtered = form.variants.filter((_, i) => i !== index);
//     setForm({ ...form, variants: filtered });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (form.variants.length === 0) return alert("Add at least one weight variant");

//     setLoading(true);
//     const data = new FormData();
//     data.append("name", form.name);
//     data.append("category", form.category);
//     if (form.image) data.append("image", form.image);
//     // Send variants as a JSON string
//     data.append("variants", JSON.stringify(form.variants));

//     try {
//       if (isEdit) {
//         await axios.put(`http://localhost:5000/api/product/${editId}`, data);
//       } else {
//         await axios.post("http://localhost:5000/api/product/create", data);
//       }
//       closeModal();
//       fetchProducts();
//     } catch (err) {
//       alert("Operation failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEdit = (p) => {
//     setIsEdit(true);
//     setEditId(p._id);
//     setForm({
//       name: p.name,
//       category: p.category?._id || "",
//       variants: p.variants || [],
//       image: null,
//     });
//     setPreview(`http://localhost:5000/uploads/${p.image}`);
//     setOpen(true);
//   };

//   const closeModal = () => {
//     setOpen(false);
//     setForm({ name: "", category: "", image: null, variants: [] });
//     setPreview(null);
//   };

//   return (
//     <div className="p-8 bg-slate-50 min-h-screen">
//       <div className="flex justify-between items-center mb-8">
//         <h2 className="text-2xl font-black text-slate-800">Inventory Management</h2>
//         <button onClick={() => setOpen(true)} className="bg-red-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold">
//           <Plus size={20} /> Add Product
//         </button>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white shadow-xl rounded-xl border border-slate-200 overflow-hidden">
//         <table className="w-full text-left">
//           <thead className="bg-slate-50 border-b">
//             <tr>
//               <th className="p-4 text-xs font-bold uppercase text-slate-500">Product</th>
//               <th className="p-4 text-xs font-bold uppercase text-slate-500">Category</th>
//               <th className="p-4 text-xs font-bold uppercase text-slate-500">Variants (Weights)</th>
//               <th className="p-4 text-xs font-bold uppercase text-slate-500 text-right">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y">
//             {products.map((p) => (
//               <tr key={p._id} className="hover:bg-slate-50/50">
//                 <td className="p-4 flex items-center gap-3">
//                   <img src={`http://localhost:5000/uploads/${p.image}`} className="w-10 h-10 rounded-lg object-cover" />
//                   <span className="font-bold text-slate-700">{p.name}</span>
//                 </td>
//                 <td className="p-4 text-slate-600">{p.category?.name}</td>
//                 <td className="p-4">
//                   <div className="flex flex-wrap gap-2">
//                     {p.variants.map((v, i) => (
//                       <span key={i} className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-100 font-bold">
//                         {v.weight} - ₹{v.currentPrice}
//                       </span>
//                     ))}
//                   </div>
//                 </td>
//                 <td className="p-4 text-right">
//                   <button onClick={() => handleEdit(p)} className="p-2 text-slate-400 hover:text-blue-600"><Pencil size={18} /></button>
//                   <button onClick={() => handleDelete(p._id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={18} /></button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* MODAL */}
//       <AnimatePresence>
//         {open && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
//             <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
//               <div className="p-6 border-b flex justify-between bg-slate-50">
//                 <h2 className="text-xl font-black">{isEdit ? "Update Product" : "New Product"}</h2>
//                 <button onClick={closeModal}><X /></button>
//               </div>

//               <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="col-span-2">
//                     <label className="text-xs font-bold text-slate-500 uppercase">Product Name</label>
//                     <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full p-3 border rounded-xl" required />
//                   </div>
//                   <div className="col-span-2">
//                     <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
//                     <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="w-full p-3 border rounded-xl" required>
//                       <option value="">Select Category</option>
//                       {categories.map((c) => (<option key={c._id} value={c._id}>{c.name}</option>))}
//                     </select>
//                   </div>

//                   {/* VARIANT SECTION */}
//                   <div className="col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
//                     <h3 className="text-sm font-black mb-3 flex items-center gap-2 text-slate-700">
//                       <Tag size={16}/> Add Weight Variants
//                     </h3>
//                     <div className="grid grid-cols-4 gap-2 mb-4">
//                       <input placeholder="Wt (500g)" value={currentVariant.weight} onChange={(e) => setCurrentVariant({...currentVariant, weight: e.target.value})} className="p-2 border rounded-lg text-sm" />
//                       <input placeholder="Stock" type="number" value={currentVariant.stock} onChange={(e) => setCurrentVariant({...currentVariant, stock: e.target.value})} className="p-2 border rounded-lg text-sm" />
//                       <input placeholder="MRP" type="number" value={currentVariant.marketPrice} onChange={(e) => setCurrentVariant({...currentVariant, marketPrice: e.target.value})} className="p-2 border rounded-lg text-sm" />
//                       <div className="flex gap-1">
//                         <input placeholder="Offer" type="number" value={currentVariant.currentPrice} onChange={(e) => setCurrentVariant({...currentVariant, currentPrice: e.target.value})} className="p-2 border rounded-lg text-sm flex-1" />
//                         <button type="button" onClick={handleAddVariant} className="bg-blue-600 text-white p-2 rounded-lg"><PlusCircle size={20}/></button>
//                       </div>
//                     </div>

//                     {/* Variant List */}
//                     <div className="space-y-2">
//                       {form.variants.map((v, i) => (
//                         <div key={i} className="flex justify-between items-center bg-white p-2 rounded-lg border text-sm font-medium">
//                           <span>{v.weight} | {v.stock} pcs | ₹{v.currentPrice} <span className="text-slate-400 line-through text-xs">₹{v.marketPrice}</span></span>
//                           <button type="button" onClick={() => removeVariant(i)} className="text-red-500"><X size={16}/></button>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="col-span-2">
//                     <label className="text-xs font-bold text-slate-500 uppercase">Product Image</label>
//                     <input type="file" onChange={(e) => {
//                       const file = e.target.files[0];
//                       setForm({...form, image: file});
//                       setPreview(URL.createObjectURL(file));
//                     }} className="w-full p-2 border border-dashed rounded-xl" />
//                     {preview && <img src={preview} className="mt-2 w-20 h-20 object-cover rounded border" />}
//                   </div>
//                 </div>

//                 <button disabled={loading} className="w-full py-4 rounded-xl font-bold text-white bg-red-600 shadow-lg flex items-center justify-center gap-2">
//                   {loading ? <Loader2 className="animate-spin" /> : "Save Product"}
//                 </button>
//               </form>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default ProductAdmin;





import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, X, Trash2, Pencil, Image as ImageIcon,
  Loader2, Tag, PlusCircle, AlertCircle
} from "lucide-react";

const ProductAdmin = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    image: null,
    variants: []
  });

  const [currentVariant, setCurrentVariant] = useState({
    weight: "", stock: "", marketPrice: "", currentPrice: ""
  });

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/product");
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch products failed", err);
    }
  };

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:5000/api/category");
    setCategories(res.data);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleAddVariant = () => {
    if (!currentVariant.weight || !currentVariant.currentPrice) {
      return alert("Weight and Offer Price are required for a variant");
    }
    setForm({ ...form, variants: [...form.variants, currentVariant] });
    setCurrentVariant({ weight: "", stock: "", marketPrice: "", currentPrice: "" });
  };

  const removeVariantFromForm = (index) => {
    const filtered = form.variants.filter((_, i) => i !== index);
    setForm({ ...form, variants: filtered });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.variants.length === 0) return alert("Add at least one weight variant");

    setLoading(true);
    const data = new FormData();
    data.append("name", form.name);
    data.append("category", form.category);
    if (form.image) data.append("image", form.image);
    data.append("variants", JSON.stringify(form.variants));

    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/product/${editId}`, data);
      } else {
        await axios.post("http://localhost:5000/api/product/create", data);
      }
      closeModal();
      fetchProducts();
    } catch (err) {
      alert("Operation failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:5000/api/product/${id}`);
        // Immediately filter out the deleted product from the state
        setProducts(products.filter(p => p._id !== id));
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  const handleEdit = (p) => {
    setIsEdit(true);
    setEditId(p._id);
    setForm({
      name: p.name,
      category: p.category?._id || "",
      variants: p.variants || [],
      image: null,
    });
    setPreview(`http://localhost:5000/uploads/${p.image}`);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setIsEdit(false);
    setForm({ name: "", category: "", image: null, variants: [] });
    setPreview(null);
  };

  return (
    <div className="p-6 md:p-10 bg-[#f8fafc] min-h-screen font-sans">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Product Catalog</h1>
          <p className="text-slate-500 font-medium">Manage your inventory, pricing, and variants.</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-green-200 transition-all active:scale-95"
        >
          <Plus size={20} strokeWidth={3} /> Add New Product
        </button>
      </div>

      {/* Table Container */}
      <div className="max-w-7xl mx-auto bg-white shadow-sm rounded-3xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="p-5 text-xs font-bold uppercase text-slate-400 tracking-wider">Product Info</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400 tracking-wider">Category</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400 tracking-wider">Available Variants</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400 tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 overflow-hidden border border-slate-200 flex-shrink-0">
                        <img
                          src={`http://localhost:5000/uploads/${p.image}`}
                          className="w-full h-full object-contain p-1"
                          onError={(e) => e.target.src = "https://via.placeholder.com/150"}
                        />
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-base">{p.name}</div>
                        <div className="text-xs font-mono text-slate-400 uppercase tracking-tighter">ID: {p.productId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[11px] rounded-full font-bold uppercase tracking-wide">
                      {p.category?.name || "Uncategorized"}
                    </span>
                  </td>
                  <td className="p-5">
                    <div className="flex flex-wrap gap-2">
                      {p.variants && p.variants.length > 0 ? (
                        p.variants.map((v, i) => (
                          <div
                            key={i}
                            className="bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-sm flex flex-col"
                          >
                            <span className="text-[11px] font-black text-slate-700">
                              {v.weight}
                            </span>

                            <span className="text-[11px] text-green-600 font-bold">
                              ₹{v.currentPrice}
                            </span>

                            <span className="text-[10px] text-red-500 font-semibold">
                              Stock: {v.stock}
                            </span>
                          </div>
                        ))
                      ) : (
                        <span className="text-xs text-slate-300 italic">
                          No variants
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(p)} className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                        <Pencil size={18} />
                      </button>
                      <button onClick={() => handleDelete(p._id)} className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal - Improved UI */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b flex justify-between items-center bg-white">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{isEdit ? "Edit Product" : "Create Product"}</h2>
                  <p className="text-sm text-slate-500">Fill in the details below</p>
                </div>
                <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={24} /></button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
                <div className="grid grid-cols-2 gap-6">
                  {/* Basic Info */}
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Product Name</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500 outline-none font-medium" placeholder="e.g. Basmati Rice" required />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Category</label>
                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500 outline-none font-medium appearance-none" required>
                      <option value="">Choose Category</option>
                      {categories.map((c) => (<option key={c._id} value={c._id}>{c.name}</option>))}
                    </select>
                  </div>

                  {/* Variant Creator Box */}
                  <div className="col-span-2 bg-slate-900 p-6 rounded-[24px] text-white shadow-inner">
                    <h3 className="text-sm font-bold mb-4 flex items-center gap-2 opacity-80"><Tag size={16} /> Pricing & Weight Variants</h3>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Weight</span>
                        <input placeholder="500g" value={currentVariant.weight} onChange={(e) => setCurrentVariant({ ...currentVariant, weight: e.target.value })} className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-sm outline-none focus:border-white/40" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Stock</span>
                        <input placeholder="10" type="number" value={currentVariant.stock} onChange={(e) => setCurrentVariant({ ...currentVariant, stock: e.target.value })} className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-sm outline-none focus:border-white/40" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-bold">MRP Price</span>
                        <input placeholder="₹100" type="number" value={currentVariant.marketPrice} onChange={(e) => setCurrentVariant({ ...currentVariant, marketPrice: e.target.value })} className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-sm outline-none focus:border-white/40" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Offer Price</span>
                        <div className="flex gap-2">
                          <input placeholder="₹80" type="number" value={currentVariant.currentPrice} onChange={(e) => setCurrentVariant({ ...currentVariant, currentPrice: e.target.value })} className="w-full p-3 bg-green-500/20 border border-green-500/30 rounded-xl text-sm text-green-400 outline-none focus:border-green-400" />
                          <button type="button" onClick={handleAddVariant} className="bg-white text-slate-900 p-3 rounded-xl hover:bg-slate-100 transition-colors"><PlusCircle size={20} /></button>
                        </div>
                      </div>
                    </div>

                    {/* Active Variants Display */}
                    <div className="flex flex-wrap gap-2">
                      {form.variants.map((v, i) => (
                        <div key={i} className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-xl border border-white/5 group relative">
                          <div>
                            <p className="text-xs font-black">{v.weight}</p>
                            <p className="text-[10px] text-slate-400">₹{v.currentPrice} <span className="line-through opacity-50">₹{v.marketPrice}</span></p>
                          </div>
                          <button type="button" onClick={() => removeVariantFromForm(i)} className="text-white/40 hover:text-red-400 transition-colors"><X size={14} /></button>
                        </div>
                      ))}
                      {form.variants.length === 0 && <p className="text-xs text-slate-500 italic">No variants added yet...</p>}
                    </div>
                  </div>

                  {/* Image Upload */}
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Product Cover Image</label>
                    <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 hover:border-green-400 transition-all cursor-pointer relative">
                      <input type="file" onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setForm({ ...form, image: file });
                          setPreview(URL.createObjectURL(file));
                        }
                      }} className="absolute inset-0 opacity-0 cursor-pointer" />
                      {preview ? (
                        <img src={preview} className="w-24 h-24 object-contain bg-white rounded-xl border p-1" />
                      ) : (
                        <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center text-slate-300"><ImageIcon size={32} /></div>
                      )}
                      <div className="text-slate-500">
                        <p className="font-bold text-sm">Upload High-Res Image</p>
                        <p className="text-xs">Supports PNG, JPG (Max 5MB)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  disabled={loading}
                  className="w-full py-5 rounded-[24px] font-black text-lg text-white bg-green-600 hover:bg-green-700 shadow-xl shadow-green-100 transition-all disabled:bg-slate-200 flex items-center justify-center gap-3"
                >
                  {loading ? <Loader2 className="animate-spin" /> : isEdit ? "Update Product" : "Confirm & Save Product"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductAdmin;