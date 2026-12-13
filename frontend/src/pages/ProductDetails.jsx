import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ShoppingCart,
  Star,
  ArrowLeft,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProduct(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load this product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="state-message">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="state-message">
        <h2>{error || "Product not found"}</h2>
        <Link to="/" className="hero-primary-btn">Back to Home</Link>
      </div>
    );
  }

  return (
    <main className="details-page section-container">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Shopping
      </Link>

      <div className="details-layout">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-content">
          <span className="section-eyebrow">
            {product.brand || product.category || "GADGET COLLECTION"}
          </span>

          <h1>{product.name}</h1>

          <div className="details-rating">
            <Star size={18} fill="currentColor" />
            {Number(product.rating || 4.5).toFixed(1)}
            <span>Customer rating</span>
          </div>

          <h2 className="details-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </h2>

          <p className="details-description">
            {product.description ||
              "Discover this amazing gadget from our technology collection. Explore modern features and enjoy a convenient shopping experience."}
          </p>

          <div className="details-stock">
            {product.stock > 0 ? "● Available in stock" : "● Out of stock"}
          </div>

          <button
            className="add-cart-btn details-cart-btn"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={19} />
            {product.stock > 0 ? "Add To Cart" : "Out Of Stock"}
          </button>

          <div className="details-promises">
            <div><Truck size={20} /> Reliable delivery</div>
            <div><ShieldCheck size={20} /> Quality-focused collection</div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;