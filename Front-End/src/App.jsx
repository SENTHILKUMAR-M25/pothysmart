// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import React from 'react'
// import { useLocation } from "react-router-dom";
// import Navbar from './components/Navbar'
// import Register from "./pages/Register";
// import VerifyOtp from "./pages/VerifyOtp";
// import Login from "./pages/Login";
// import Home from "./components/Home";
// import AdminRegister from "./admin/pages/AdminRegister";
// import AdminLogin from "./admin/pages/AdminLogin";
// import AdminLayout from "./admin/AdminLayout";
// import Dashboard from "./admin/pages/Dashboard";
// import Users from "./admin/pages/Users";
// import Orders from "./admin/pages/Orders";
// import AdminProtectedRoute from "./admin/pages/AdminProtectedRoute";
// import CategoryAdmin from "./admin/pages/Category";
// import ProductAdmin from "./admin/pages/ProductAdmin";
// import CategoryProductPage from "./pages/CategoryProduct";
// import CartPage from "./pages/CartPage";
// import Footer from "./components/Footer";
// import Checkout from "./pages/Checkout";
// import UserLayout from "./User/UserLayout";
// import UserDashboard from "./User/UserDashboard";
// import Profile from "./User/Profile";

// const App = () => {
//   const hideLayoutRoutes = [
//   "/login",
//   "/register",
//   "/verify",
//   "/admin/login",
//   "/admin/register",
// ];
// const location = useLocation();

// const hideLayout = hideLayoutRoutes.some((path) =>
//   location.pathname.startsWith(path)
// );
//   return (
//     <>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route />
//           <Route path="/" element={<Home />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/verify" element={<VerifyOtp />} />
//           <Route path="/login" element={<Login />} />


//           <Route path="/admin/register" element={<AdminRegister />} />
//           <Route path="/admin/login" element={<AdminLogin />} />
//           <Route path="/category/:categoryId" element={<CategoryProductPage />} />
//           <Route path="/cart" element={<CartPage />} />
//           <Route path="/checkout" element={<Checkout />} />

//           <Route element={<AdminProtectedRoute />}>

//             <Route path="/admin" element={<AdminLayout />}>
//               <Route index element={<Dashboard />} />
//               <Route path="category" element={<CategoryAdmin />} />
//               <Route path="category" element={<CategoryAdmin />} />
//               <Route path="product" element={<ProductAdmin />} />
//               <Route path="users" element={<Users />} />
//               <Route path="orders" element={<Orders />} />
//             </Route>

//           </Route>
//           <Route path="/user" element={<UserDashboard />}/>

//         </Routes>
//         <Footer />
//       </BrowserRouter>
//     </>
//   )
// }

// export default App



import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import React from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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
import Checkout from "./pages/Checkout";

import UserDashboard from "./User/UserDashboard";
import BillPage from "./pages/BillPage";

const AppLayout = () => {
  const location = useLocation();

  const hideLayoutRoutes = [
    "/login",
    "/register",
    "/verify",
    "/admin/login",
    "/admin/register",
    "/admin",

  ];

  const hideLayout = hideLayoutRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/category/:categoryId" element={<CategoryProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/bill/:orderId" element={<BillPage />} />
        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="category" element={<CategoryAdmin />} />
            <Route path="product" element={<ProductAdmin />} />
            <Route path="users" element={<Users />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Route>

        <Route path="/user" element={<UserDashboard />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
};

export default App;