import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cart, totalItems, totalPrice, clearCart } = useCart();

  const [success, setSuccess] = useState(false);
  const [payment, setPayment] = useState("Cash on Delivery");

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (payment === "Online Payment") {
      alert(
        "Online Payment is not available yet. Please select Cash on Delivery.",
      );
      return;
    }

    
    setSuccess(true);

    
    clearCart();
  };

 
  if (success) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-icon">✓</div>

          <h1>Order Placed Successfully!</h1>

          <p>
            Thank you for shopping with BAGSTORE. Your order has been placed
            successfully. We will contact you soon.
          </p>

          <Link to="/collection" className="back-shopping">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  
  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h2>Your Cart is Empty!</h2>

          <p>Please add products before checkout.</p>

          <Link to="/collection" className="back-shopping">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="checkout-container">
        
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-section">
            <h2>01. Customer Information</h2>

            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone number" required />
          </div>

          
          <div className="checkout-section">
            <h2>02. Shipping Address</h2>

            <label>Full Address</label>
            <textarea
              placeholder="House number, street, area..."
              rows="3"
              required
            />

            <label>City</label>
            <input type="text" placeholder="Enter your city" required />

            <label>Postal Code</label>
            <input type="text" placeholder="Enter postal code" required />
          </div>

          <div className="checkout-section">
            <h2>03. Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={payment === "Cash on Delivery"}
                onChange={(e) => setPayment(e.target.value)}
              />
              <span>Cash on Delivery</span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Online Payment"
                checked={payment === "Online Payment"}
                onChange={(e) => setPayment(e.target.value)}
              />
              <span>Online Payment (Demo Only)</span>
            </label>

            {payment === "Online Payment" && (
              <p className="payment-note">
                Online payment is not connected yet. Please select Cash on
                Delivery.
              </p>
            )}
          </div>

          
          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

       
        <div className="checkout-summary">
          <h2>Your Order</h2>

          {cart.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="checkout-product-info">
                <h4>{item.name}</h4>

                <p>Quantity: {item.quantity}</p>

                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            </div>
          ))}

          <hr />

          <div className="checkout-total-row">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="checkout-total-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="checkout-total-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <hr />

          <div className="checkout-grand-total">
            <h3>Total</h3>
            <h3>${totalPrice.toFixed(2)}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
