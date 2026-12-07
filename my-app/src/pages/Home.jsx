import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

import Bag1 from "../assets/Bag1.png";
import Bag2 from "../assets/Bag2.avif";
import Bag3 from "../assets/Bag3.avif";
import Bag4 from "../assets/Bag4.jpeg";

function Home() {
  const images = [Bag1, Bag2, Bag3];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const bags = [
    { id: 1, name: "Classic Handbag", price: "$45", image: Bag1 },
    { id: 2, name: "Travel Backpack", price: "$55", image: Bag2 },
    { id: 3, name: "Leather Bag", price: "$65", image: Bag3 },
    { id: 4, name: "Fashion Bag", price: "$40", image: Bag4 },
  ];

  return (
    <div className="Home">
      <h1>Our Collection</h1>

      <div className="slider">
        <img src={images[current]} alt="Bag Collection" className="banner" />
      </div>

      <section className="collection">
        <h2>Featured Bags</h2>
        <p>Explore our latest bag collection</p>

        <div className="bag-container">
          {bags.map((bag) => (
            <div className="bag-card" key={bag.id}>
              <img src={bag.image} alt={bag.name} />

              <h3>{bag.name}</h3>

              <p>{bag.price}</p>

              <Link to="/collection" className="shop-now-btn">
                Shop Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
