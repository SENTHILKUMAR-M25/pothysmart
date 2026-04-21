import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, UserX, Loader2, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null); // For delete confirmation

  // 1. Fetch Users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Retrieve token from localStorage or your Auth Context
      const authData = JSON.parse(localStorage.getItem("auth"));
      const token = authData?.token || ""; 

      const res = await axios.get("http://localhost:5000/api/auth/all-users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Delete User Logic
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/auth/user/${id}`);
      setUsers(users.filter((u) => u._id !== id));
      setDeleteId(null); // Close modal
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-green-600">
      <Loader2 className="animate-spin mb-2" size={40} />
      <span className="font-bold">Syncing User Database...</span>
    </div>
  );

  return (
    <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-800">User Management</h1>
          <p className="text-gray-500 font-medium">Manage and monitor registered customers</p>
        </div>
        <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl font-bold border border-green-100">
          Total Users: {users.length}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
        <table className="w-full text-left border-collapse bg-white">
          <thead>
            <tr className="bg-[#008a3d] text-white">
              <th className="p-4 font-bold uppercase text-xs tracking-wider">User Info</th>
              <th className="p-4 font-bold uppercase text-xs tracking-wider">Contact Details</th>
              <th className="p-4 font-bold uppercase text-xs tracking-wider">Location</th>
              <th className="p-4 font-bold uppercase text-xs tracking-wider text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {users.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-12 text-center text-gray-400">
                  <UserX className="mx-auto mb-4 opacity-20" size={64} />
                  <p className="text-lg font-medium">No users found in database</p>
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 text-green-700 flex items-center justify-center rounded-full font-black">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{user.name}</p>
                        <p className="text-xs text-gray-400">ID: {user.userId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm font-semibold text-gray-700">{user.email}</p>
                    <p className="text-xs text-gray-400">{user.phone || "No Phone"}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-gray-600 italic">
                      {user.address || "Address not provided"}
                    </p>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => setDeleteId(user._id)}
                      className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      title="Delete User"
                    >
                      <Trash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteId && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 flex items-center justify-center rounded-full mx-auto mb-4">
                <ShieldAlert size={32} />
              </div>
              <h2 className="text-xl font-black text-gray-800 mb-2">Are you sure?</h2>
              <p className="text-gray-500 text-sm mb-8">
                This action is permanent. The user will lose access to their account immediately.
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setDeleteId(null)}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handleDelete(deleteId)}
                  className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminUsers;