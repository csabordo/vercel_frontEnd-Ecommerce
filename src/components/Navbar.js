import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { FaShoppingCart, FaUser, FaBars, FaTimes } from "react-icons/fa";

const Navbar = ({ search = "", setSearch = () => {} }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const isLoggedIn = !!localStorage.getItem("token");
  const handleUserClick = () => navigate(isLoggedIn ? "/profile" : "/login");

  return (
    <div className="nav-outer">
      <div className="nav-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span>e</span>Store
        </Link>

        {/* 
          --- NAVIGATION LINKS (Used for mobile/dropdown) ---
          Note: Fixed class name syntax from quotes to backticks.
        */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={closeMenu}>HOME</Link></li>
          <li><Link to="/categories" onClick={closeMenu}>PRODUCTS</Link></li>
          
          {/* New: Profile Link in the dropdown (mobile-only-link) */}
          <li className="mobile-only-link">
            <Link to={isLoggedIn ? "/profile" : "/login"} onClick={closeMenu}>
              <FaUser style={{marginRight: '8px'}} />
              {isLoggedIn ? "PROFILE" : "LOGIN"}
            </Link>
          </li>
          
          {/* New: Cart Link in the dropdown (mobile-only-link) */}
          <li className="mobile-only-link">
            <Link to="/cart" onClick={closeMenu}>
              <FaShoppingCart style={{marginRight: '8px'}} />
              CART
            </Link>
          </li>
        </ul>

        <div className="nav-right">
          <div className="search-pill">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* 
            --- ICON SECTION: Hidden when menuOpen is true (mobile dropdown is active) ---
          */}
          {!menuOpen && (
            <>
              {/* Desktop/Tablet User Icon */}
              <div className="icon-circle desktop-icon" title={isLoggedIn ? "Profile" : "Account"} onClick={handleUserClick}>
                <FaUser />
              </div>

              {/* Desktop/Tablet Cart Icon */}
              <div className="icon-section desktop-icon">
                <Link to="/cart" className="icon-circle" title="Cart">
                  <FaShoppingCart />
                </Link>
              </div>
            </>
          )}

          {/* Hamburger Icon */}
          <div className="hamburger-icon" onClick={toggleMenu}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;