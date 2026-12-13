import React, { useState } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar({ search, setSearch }) {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand-logo">
          <span className="logo-icon">
            <Sparkles size={23} />
          </span>
          <span>GADGET<span className="logo-highlight">VERSE</span></span>
        </Link>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <a href="/#categories" onClick={() => setMenuOpen(false)}>
            Categories
          </a>
          <a href="/#products" onClick={() => setMenuOpen(false)}>
            Products
          </a>
          <a href="/#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </nav>

        <div className="nav-actions">
          <div className="nav-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search gadgets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Link to="/cart" className="cart-icon">
            <ShoppingBag size={21} />
            <span>Cart</span>
            <span className="cart-count">{totalItems}</span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;