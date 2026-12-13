import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { Instagram, Github, ArrowUpRight } from "lucide-react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand-logo">
            GADGET<span className="logo-highlight">VERSE</span>
          </Link>
          <p>
            Explore modern gadgets and discover technology
            designed for everyday life.
          </p>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Instagram size={19} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <Github size={19} />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <a href="/#products">Products</a>
          <a href="/#categories">Categories</a>
          <a href="/#about">About Us</a>
        </div>

        <div className="footer-column">
          <h3>Shopping</h3>
          <Link to="/cart">My Cart</Link>
          <Link to="/">Shop Gadgets</Link>
        </div>

        <div className="footer-column">
          <h3>Project</h3>
          <p>AI Gadget Store</p>
          <p>React + Node.js + MongoDB</p>
          <p>Full Stack Development</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 GadgetVerse. All rights reserved.</p>
        <span>Built with creativity and technology <ArrowUpRight size={15} /></span>
      </div>
    </footer>
  );
}

function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="app">
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home search={search} />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;