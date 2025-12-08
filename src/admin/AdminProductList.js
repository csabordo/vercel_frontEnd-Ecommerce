import React, { useState, useEffect } from "react";
import { FiEdit } from "react-icons/fi";
import { FaTrash } from "react-icons/fa";
import AdminEditProduct from "./AdminEditProduct";
import AdminAddProduct from "./AdminAddProduct"; // <-- 1. Import the Add component
import axios from "axios";
import "./AdminProductList.css";

export default function AdminProductList() {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false); // <-- 2. State for Add Modal
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/products", {
        headers: {
          Authorization: `${token}`,
          Accept: "application/json",
        },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openEdit = (product) => {
    setSelectedProduct(product);
    setEditModalOpen(true);
  };

  const closeAddModal = () => { // Function to close the Add modal
    setAddModalOpen(false);
  }

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      // NOTE: Ensure your API route is correct (you used /api/admin/products here)
      await axios.delete(`http://localhost:8082/api/admin/products/${id}`, { 
        headers: {
          Authorization: `${token}`,
        },
      });
      setProducts(products.filter((p) => p.id !== id));
      alert("Product deleted successfully");
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product. Make sure you are admin.");
    }
  };

  return (
    <div className="admin-main">
      
      {/* ADD PRODUCT BUTTON */}
      <div className="table-controls">
        <button 
          className="add-product-btn" 
          onClick={() => setAddModalOpen(true)} // <-- 3. Open Add Modal
        >
          ➕ Add New Product
        </button>
      </div>
      
      <div className="product-table-wrapper">

        {/* HEADER */}
        <div className="table-header">
          <span>ID</span>
          <span>PRODUCT NAME</span>
          <span>PRICE</span>
          <span>IN STOCK</span>
          <span style={{ textAlign: "right" }}>ACTIONS</span>
        </div>

        {/* PRODUCT ROWS */}
        <div className="table-body">
          {products.map((p) => (
            <div className="product-row" key={p.id}>
              <span>{p.id}</span>
              <span>{p.name}</span>
              <span>${Number(p.price).toFixed(2)}</span>
              <span>{p.inStock ? "Yes" : "No"}</span>

              <span className="actions">
                <FiEdit 
                  size={18} 
                  className="edit-icon" 
                  onClick={() => openEdit(p)}
                />
                <FaTrash 
                  size={18} 
                  className="delete-icon" 
                  onClick={() => deleteProduct(p.id)}
                />
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* 4. RENDER ADD MODAL */}
      <AdminAddProduct
        isOpen={addModalOpen}
        onClose={closeAddModal}
        onCreated={fetchProducts} // Refresh list after creation
      />


      {/* RENDER EDIT MODAL (Unchanged) */}
      {editModalOpen && selectedProduct && (
        <AdminEditProduct
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          product={selectedProduct}
          onUpdated={fetchProducts} // Refresh list after edit
        />
      )}
    </div>
  );
}