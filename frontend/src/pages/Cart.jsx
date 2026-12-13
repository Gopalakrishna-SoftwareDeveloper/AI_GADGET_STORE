import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <main className="cart-page section-container">
      <div className="cart-title">
        <span className="section-eyebrow">YOUR SHOPPING BAG</span>
        <h1>Shopping <span>Cart</span></h1>
        <p>You have {totalItems} item(s) in your cart.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon"><ShoppingBag size={45} /></div>
          <h2>Your cart is waiting for gadgets!</h2>
          <p>Explore our collection and add something you like.</p>
          <Link to="/" className="hero-primary-btn">
            Start Shopping <ArrowRight size={18} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item._id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-info">
                  <span>{item.brand || item.category}</span>
                  <h3>{item.name}</h3>
                  <strong>
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </strong>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock}
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <div className="cart-item-end">
                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>

                  <button
                    className="remove-item"
                    onClick={() => removeFromCart(item._id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              </div>
            ))}

            <Link to="/" className="continue-shopping">
              <ArrowLeft size={17} /> Continue Shopping
            </Link>
          </div>

          <aside className="cart-summary">
            <span className="section-eyebrow">ORDER SUMMARY</span>
            <h2>Cart Total</h2>

            <div className="summary-line">
              <span>Total Items</span>
              <strong>{totalItems}</strong>
            </div>

            <div className="summary-line">
              <span>Subtotal</span>
              <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-line">
              <span>Delivery</span>
              <strong>Calculated at checkout</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() =>
                window.alert(
                  "Checkout is not connected yet. This is a demonstration project."
                )
              }
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>

            <p className="checkout-note">
              Checkout and payment integration can be added as a future feature.
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;