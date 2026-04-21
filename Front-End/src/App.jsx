import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from 'react'
import Navbar from './components/Navbar'
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import Login from "./pages/Login";
import Home from "./components/Home";
import AdminRegister from "./admin/pages/AdminRegister";
import AdminLogin from "./admin/pages/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Users from "./admin/pages/Users";
import Orders from "./admin/pages/Orders";
import AdminProtectedRoute from "./admin/pages/AdminProtectedRoute";
import CategoryAdmin from "./admin/pages/Category";
import ProductAdmin from "./admin/pages/ProductAdmin";
import CategoryProductPage from "./pages/CategoryProduct";
import CartPage from "./pages/CartPage";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route />
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<VerifyOtp />} />
          <Route path="/login" element={<Login />} />


          <Route path="/admin/register" element={<AdminRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/category/:categoryId" element={<CategoryProductPage />} />
          <Route path="/cart" element={<CartPage />} />


          <Route element={<AdminProtectedRoute />}>

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="category" element={<CategoryAdmin />} />
              <Route path="category" element={<CategoryAdmin />} />
              <Route path="product" element={<ProductAdmin />} />
              <Route path="users" element={<Users />} />
              <Route path="orders" element={<Orders />} />
            </Route>
          </Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App