import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Star,
  ArrowUpRight,
  Heart,
} from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();

  if (!product) return null;

  const {
    _id,
    name,
    brand,
    category,
    price,
    image,
    rating = 4.5,
    stock = 0,
  } = product;

  return (
    <article
      className="product-card"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="product-image-box">
        <span className="product-tag">TRENDING</span>

        <button
          className="wishlist-btn"
          aria-label={`Wishlist ${name}`}
          onClick={() => window.alert("Wishlist feature coming soon!")}
        >
          <Heart size={18} />
        </button>

        <Link to={`/product/${_id}`}>
          <img
            src={image}
            alt={name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/500x400/24204b/ffffff?text=Gadget";
            }}
          />
        </Link>

        <Link to={`/product/${_id}`} className="quick-view">
          <span>Quick View</span>
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="product-info">
        <div className="product-brand">
          {brand || category || "TECH COLLECTION"}
        </div>

        <Link to={`/product/${_id}`} className="product-name">
          <h3>{name}</h3>
        </Link>

        <div className="product-rating">
          <Star size={15} fill="currentColor" />
          <span>{Number(rating).toFixed(1)}</span>
          <span className="rating-text">Customer rating</span>
        </div>

        <div className="product-card-bottom">
          <div>
            <span className="price-label">PRICE</span>
            <h2>₹{Number(price).toLocaleString("en-IN")}</h2>
          </div>

          <span className={stock > 0 ? "stock-status" : "stock-status out"}>
            {stock > 0 ? "In Stock" : "Sold Out"}
          </span>
        </div>

        <button
          className="add-cart-btn"
          onClick={() => addToCart(product)}
          disabled={stock <= 0}
        >
          <ShoppingCart size={18} />
          {stock > 0 ? "Add To Cart" : "Out Of Stock"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;