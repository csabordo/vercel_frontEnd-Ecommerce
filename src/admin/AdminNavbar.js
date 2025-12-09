import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import "./Admin.css";

export default function AdminNavbar() {
  const location = useLocation();

  return (
    <div className="admin-nav-outer">
      <div className="admin-nav-inner">
        
        {/* Logo */}
        <Link to="/admin/products" className="admin-logo">
          <span>e</span>Store Admin
        </Link>

        {/* Nav links */}
        <ul className="admin-nav-links">
          <li>
            <Link
              to="/admin/products"
              className={location.pathname === "/admin/products" ? "active-link" : ""}
            >
              PRODUCT LIST
            </Link>
          </li>
          <li>
            <Link
              to="/admin/products/add"
              className={location.pathname === "/admin/products/add" ? "active-link" : ""}
            >
              ADD PRODUCT
            </Link>
          </li>
        </ul>

        {/* Right Side Icons */}
        <div className="admin-nav-right">
          <div className="admin-search-pill">
            <input type="text" placeholder="Search products..." />
          </div>

          <Link to="/admin/account" className="admin-icon-circle" title="Admin Account">
            <FaUser />
          </Link>
        </div>
      </div>
    </div>
  );
}
