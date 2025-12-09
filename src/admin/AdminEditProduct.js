import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:8082";

export default function AdminEditProduct({ isOpen, onClose, product, onUpdated }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    inStock: true,
  });
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const token = localStorage.getItem("token");

  // Load product data when modal opens
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        description: product.description || "",
        price: Number(product.price) || 0,
        inStock: product.inStock ?? true,
      });
      setImage(null);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleUpdate = async () => {
    const numericPrice = parseFloat(formData.price);
    if (!formData.name || !numericPrice || numericPrice <= 0) {
      return alert("Product name and a positive price are required.");
    }

    setLoading(true);

    try {
      const data = new FormData();

      // Use method spoofing for Laravel PUT
      data.append("_method", "PUT"); 
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", numericPrice.toFixed(2));
      data.append("inStock", formData.inStock ? 1 : 0);

      // Only append image if a new one is selected
      if (image) {
        data.append("image", image);
      }

      await axios.post(
        `${API_BASE_URL}/api/products/${product.id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (onUpdated) onUpdated(); // refresh product list
      alert("Product updated successfully!");
      onClose();
    } catch (err) {
      console.error("Update error:", err.response || err);
      const errorMessage =
        err.response?.data?.message || "Failed to update product. Check console for details.";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-modal-backdrop" onClick={onClose}>
      <div className="edit-modal-card" onClick={e => e.stopPropagation()}>
        <span className="edit-modal-close" onClick={!loading ? onClose : null}>×</span>
        <h2 className="addproduct-title">Edit Product</h2>

        <div className="addproduct-grid">
          <div className="input-group">
            <label>PRODUCT NAME</label>
            <input
              type="text"
              value={formData.name}
              onChange={e => updateField("name", e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>DESCRIPTION</label>
            <textarea
              rows="4"
              value={formData.description}
              onChange={e => updateField("description", e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>PRICE</label>
            <input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={e => updateField("price", e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>IN STOCK</label>
            <input
              type="checkbox"
              checked={formData.inStock}
              onChange={e => updateField("inStock", e.target.checked)}
              disabled={loading}
            />
          </div>

          <div className="upload-group">
            <label className="upload-label">PRODUCT IMAGE</label>
            <div className="custom-file-upload">
              <span>{image ? image.name : "Choose a new image…"}</span>
              <input
                type="file"
                onChange={e => setImage(e.target.files[0])}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <button
          className="addproduct-btn"
          style={{ marginTop: "20px", opacity: loading ? 0.6 : 1 }}
          onClick={handleUpdate}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Product"}
        </button>
      </div>
    </div>
  );
}
