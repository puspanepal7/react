import React from "react";
import "./About.css";

import Bag1 from "../assets/Bag1.png";
import Bag2 from "../assets/Bag2.avif";
import Bag3 from "../assets/Bag3.avif";
import Bag4 from "../assets/Bag4.jpeg";

function About() {
  return (
    <div className="about-page">
      
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>
            About <span>BAGSTORE</span>
          </h1>
          <p>Your Style, Our Passion.</p>
          <p>
            Discover stylish, elegant and quality bags that match your everyday
            lifestyle.
          </p>
        </div>
      </section>

      
      <section className="our-story">
        <div className="story-image">
          <img src={Bag1} alt="Our Bag Collection" />
        </div>

        <div className="story-content">
          <h2>Our Story</h2>

          <p>
            Welcome to BAGSTORE! We believe that a bag is more than just an
            accessory. It is a part of your personality and everyday lifestyle.
          </p>

          <p>
            Our goal is to bring you stylish, comfortable and affordable bags
            that make every moment special.
          </p>
        </div>
      </section>

      
      <section className="mission-section">
        <div className="section-heading">
          <h2>Our Mission & Vision</h2>
          <p>What drives us forward</p>
        </div>

        <div className="mission-container">
          <div className="mission-card">
            <h3>Our Mission</h3>
            <p>
              To provide stylish, quality and affordable bags that make everyday
              life easier and more fashionable.
            </p>
          </div>

          <div className="mission-card">
            <h3>Our Vision</h3>
            <p>
              To become a trusted destination for fashionable bags and customer
              satisfaction.
            </p>
          </div>
        </div>
      </section>

     
      <section className="why-us">
        <div className="section-heading">
          <h2>Why Choose Us?</h2>
          <p>What makes BAGSTORE special</p>
        </div>

        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3>Quality Products</h3>
            <p>Stylish and quality bags for everyday use.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♡</div>
            <h3>Affordable Prices</h3>
            <p>Fashionable bags at budget-friendly prices.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">➤</div>
            <h3>Fast Delivery</h3>
            <p>Convenient delivery for your orders.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Customer Support</h3>
            <p>We always care about customer satisfaction.</p>
          </div>
        </div>
      </section>

     
      <section className="about-collection">
        <div className="section-heading">
          <h2>Explore Our Collection</h2>
          <p>Find the perfect bag for your style</p>
        </div>

        <div className="about-bag-container">
          <div className="about-bag-card">
            <img src={Bag1} alt="Classic Handbag" />
            <h3>Classic Handbag</h3>
          </div>

          <div className="about-bag-card">
            <img src={Bag2} alt="Travel Backpack" />
            <h3>Travel Backpack</h3>
          </div>

          <div className="about-bag-card">
            <img src={Bag3} alt="Leather Bag" />
            <h3>Leather Bag</h3>
          </div>

          <div className="about-bag-card">
            <img src={Bag4} alt="Fashion Bag" />
            <h3>Fashion Bag</h3>
          </div>
        </div>
      </section>

      
      <section className="about-cta">
        <h2>Find Your Perfect Bag</h2>

        <p>Explore our collection and discover your everyday style.</p>

        <a href="/collection" className="explore-btn">
          Explore Collection
        </a>
      </section>
    </div>
  );
}

export default About;
