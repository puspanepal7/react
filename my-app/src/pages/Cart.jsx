import React from "react";
import "./Cart.css";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
    totalItems,
  } = useCart();

  return (
    <div className="cart-page">
      {/* Cart Header */}
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>You have {totalItems} items in your cart.</p>
      </div>

      {/* Empty Cart */}
      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>

          <h2>Your Cart is Empty!</h2>

          <p>Looks like you haven't added any bags yet.</p>

          <Link to="/collection">Continue Shopping</Link>
        </div>
      ) : (
        /* Cart Products */
        <div className="cart-container">
          <div className="cart-products">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>

                  <p>{item.category}</p>

                  <h4>${item.price}</h4>

                  {/* Quantity Control */}
                  <div className="quantity-control">
                    <button onClick={() => decreaseQuantity(item.id)}>−</button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                </div>

                <div className="cart-item-right">
                  <h4>${(item.price * item.quantity).toFixed(2)}</h4>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>Free</span>
            </div>

            <hr />

            <div className="summary-total">
              <h3>Total</h3>
              <h3>${totalPrice.toFixed(2)}</h3>
            </div>

            {/* Checkout Link */}
            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>

            <Link to="/collection" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
