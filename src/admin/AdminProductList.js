import React, { useState, useEffect } from "react";
import { FiEdit } from "react-icons/fi";
import { FaTrash } from "react-icons/fa";
import AdminEditProduct from "./AdminEditProduct";
import AdminAddProduct from "./AdminAddProduct";
import axios from "axios";
import "./AdminProductList.css";

export default function AdminProductList() {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  // Fetch products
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

  const closeAddModal = () => setAddModalOpen(false);

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:8082/api/products/${id}`, {
        headers: { Authorization: `${token}` },
      });
      setProducts(products.filter((p) => p.id !== id));
      alert("Product deleted successfully");
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product. Make sure you are admin.");
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-main">
      {/* Controls */}
      <div className="table-controls">
        <input
          type="text"
          className="admin-search"
          placeholder="Search product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="add-product-btn"
          onClick={() => setAddModalOpen(true)}
        >
          ➕ Add New Product
        </button>
      </div>

      {/* Product Table */}
      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>In Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>${Number(p.price).toFixed(2)}</td>
                <td>{p.inStock ? "Yes" : "No"}</td>
                <td className="actions">
                  <FiEdit size={18} className="edit-icon" onClick={() => openEdit(p)} />
                  <FaTrash size={18} className="delete-icon" onClick={() => deleteProduct(p.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      <AdminAddProduct
        isOpen={addModalOpen}
        onClose={closeAddModal}
        onCreated={fetchProducts}
      />

      {/* Edit Modal */}
      {editModalOpen && selectedProduct && (
        <AdminEditProduct
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          product={selectedProduct}
          onUpdated={fetchProducts}
        />
      )}
    </div>
  );
}
