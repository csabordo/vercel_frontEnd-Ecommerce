import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import Categories from "./components/Categories";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import ProfilePage from "./components/ProfilePage";
import LoginPanel from "./components/LogInPanel";

import AdminAddProduct from "./admin/AdminAddProduct";
import AdminProductList from "./admin/AdminProductList";
import AdminEditProduct from "./admin/AdminEditProduct";

import { CartProvider } from "./context/CartContext";
import "./App.css";

// Layout wrapper to hide navbar on admin pages
function AppLayout() {
  const location = useLocation();

  // Hide navbar on admin pages
  const hideNavbar = location.pathname.startsWith("/admin");

  return (
    <div className="App">
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* USER ROUTES */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPanel />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* ADMIN ROUTES */}
        <Route 
          path="/admin/products" 
          element={
            <AdminRoute>
              <AdminProductList />
            </AdminRoute>
          } 
        />
        <Route 
          path="/admin/products/add" 
          element={
            <AdminRoute>
              <AdminAddProduct />
            </AdminRoute>
          } 
        />
        <Route 
          path="/admin/products/edit/:id" 
          element={
            <AdminRoute>
              <AdminEditProduct />
            </AdminRoute>
          } 
        />
      </Routes>
    </div>
  );
}

// Component to protect admin routes
function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Redirect to login if not admin
  if (!token || role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Main App component
export default function App() {
  return (
    <CartProvider>
      <Router>
        <AppLayout />
      </Router>
    </CartProvider>
  );
}
