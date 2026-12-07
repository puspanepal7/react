import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-box">
          <h2>
            BAG<span>STORE.</span>
          </h2>

          <p>Discover stylish and quality bags for your everyday lifestyle.</p>
        </div>

        
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/collection">Collection</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        
        <div className="footer-box">
          <h3>Customer Service</h3>

          <ul>
            <li>
              <a href="#">Shipping Policy</a>
            </li>
            <li>
              <a href="#">Return Policy</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">FAQs</a>
            </li>
          </ul>
        </div>

        
        <div className="footer-box">
          <h3>Contact Us</h3>

          <p>Email: bagstore@gmail.com</p>
          <p>Phone: +977 9800000000</p>
          <p>Location: Kathmandu, Nepal</p>
        </div>
      </div>

      
      <div className="footer-bottom">
        <p>© 2026 BAGSTORE. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
