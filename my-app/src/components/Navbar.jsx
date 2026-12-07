import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">BAGSTORE</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/collection">Collection</Link>
        <Link to="/contact">Contact</Link>

        <Link to="/cart" className="cart-link">
          🛒 Cart
          <span className="cart-badge">{totalItems}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
