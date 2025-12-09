import React, { useState } from "react";
import axios from "axios";
import "./AdminAddProduct.css"
const API_BASE_URL = "http://localhost:8082";

export default function AdminAddProduct({ isOpen, onClose, onCreated }) {
  // Initial state is empty for a new product
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    inStock: true, // Default to in stock
  });
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const token = localStorage.getItem("token");

  // Only render if the modal is open
  if (!isOpen) return null;

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreate = async () => {
    // Basic validation
    // Ensure the price is treated as a number for validation
    const numericPrice = parseFloat(formData.price);

    if (!formData.name || !numericPrice || numericPrice <= 0) {
      return alert("Product name and a positive price are required.");
    }

    setLoading(true);

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("description", formData.description);

      // Ensure price is sent as a cleaned, numeric value.
      data.append("price", numericPrice.toFixed(2));

      data.append("in_stock", formData.inStock ? 1 : 0);

      // 👇 COMBINED LOGIC: Let the backend handle the default image.
      // We only append the 'image' field if an actual file is selected.
      if (image) {
        data.append("image", image);
      } 
      // If 'image' is null, the field is simply omitted from the FormData payload.
      // The backend should check for the absence of 'image' and apply the default URL.
      
      // API call to create a new product (POST request)
      await axios.post(
        `${API_BASE_URL}/api/products`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (onCreated) onCreated(); // Call callback to refresh parent list
      alert("Product added successfully!");
      onClose();

      // Reset form after successful submission
      setFormData({
        name: "",
        description: "",
        price: 0,
        inStock: true,
      });
      setImage(null);

    } catch (err) {
      console.error("Creation error:", err.response || err);
      const errorMessage =
        err.response?.data?.message || "Failed to add product. Check console for details.";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-modal-backdrop" onClick={onClose}>
      <div className="edit-modal-card" onClick={(e) => e.stopPropagation()}>
        <span className="edit-modal-close" onClick={!loading ? onClose : null}>
          ×
        </span>
        <h2 className="addproduct-title">Add New Product</h2>

        <div className="addproduct-grid">
          <div className="input-group">
            <label>PRODUCT NAME</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>DESCRIPTION</label>
            <textarea
              rows="4"
              value={formData.description}
              onChange={(e) => updateField("description", e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>PRICE</label>
            <input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => updateField("price", e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label>IN STOCK</label>
            <input
              type="checkbox"
              checked={formData.inStock}
              onChange={(e) => updateField("inStock", e.target.checked)}
              disabled={loading}
            />
          </div>

          <div className="upload-group">
            <label className="upload-label">PRODUCT IMAGE</label>
            <div className="custom-file-upload">
              <span>{image ? image.name : "Choose an image…"}</span>
              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <button
          className="addproduct-btn"
          style={{ marginTop: "20px", opacity: loading ? 0.6 : 1 }}
          onClick={handleCreate}
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>
    </div>
  );
}