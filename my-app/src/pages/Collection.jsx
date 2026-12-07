import React, { useState } from "react";
import "./Collection.css";
import { useCart } from "../context/CartContext";


import Handbag1 from "../assets/Handbag1.jpeg";
import Handbag2 from "../assets/Handbag2.jpeg";
import Handbag3 from "../assets/Handbag3.jpeg";
import Handbag4 from "../assets/Handbag4.avif";


import Backpack1 from "../assets/Backpack1.jpeg";
import Backpack2 from "../assets/Backpack2.jpeg";
import Backpack3 from "../assets/Backpack3.jpeg";
import Backpack4 from "../assets/Backpack4.jpg";


import Shoulder1 from "../assets/Shoulder1.jpg";
import Shoulder2 from "../assets/Shoulder2.jpeg";
import Shoulder3 from "../assets/Shoulder3.jpg";
import Shoulder4 from "../assets/Shoulder4.jpg";


import Travel1 from "../assets/Travel1.jpeg";
import Travel2 from "../assets/Travel2.jpeg";
import Travel3 from "../assets/Travel3.jpeg";
import Travel4 from "../assets/Travel4.avif";

function Collection() {
  
  const { addToCart, totalItems } = useCart();


  const products = [
    {
      id: 1,
      name: "Classic Handbag",
      price: 45,
      category: "Handbags",
      image: Handbag1,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Elegant Handbag",
      price: 50,
      category: "Handbags",
      image: Handbag2,
      rating: 4.7,
    },
    {
      id: 3,
      name: "Leather Handbag",
      price: 65,
      category: "Handbags",
      image: Handbag3,
      rating: 4.9,
    },
    {
      id: 4,
      name: "Fashion Handbag",
      price: 40,
      category: "Handbags",
      image: Handbag4,
      rating: 4.6,
    },

    
    {
      id: 5,
      name: "Travel Backpack",
      price: 55,
      category: "Backpacks",
      image: Backpack1,
      rating: 4.8,
    },
    {
      id: 6,
      name: "School Backpack",
      price: 35,
      category: "Backpacks",
      image: Backpack2,
      rating: 4.5,
    },
    {
      id: 7,
      name: "Leather Backpack",
      price: 60,
      category: "Backpacks",
      image: Backpack3,
      rating: 4.7,
    },
    {
      id: 8,
      name: "Casual Backpack",
      price: 45,
      category: "Backpacks",
      image: Backpack4,
      rating: 4.6,
    },

    
    {
      id: 9,
      name: "Classic Shoulder Bag",
      price: 45,
      category: "Shoulder Bags",
      image: Shoulder1,
      rating: 4.8,
    },
    {
      id: 10,
      name: "Mini Shoulder Bag",
      price: 38,
      category: "Shoulder Bags",
      image: Shoulder2,
      rating: 4.6,
    },
    {
      id: 11,
      name: "Luxury Shoulder Bag",
      price: 70,
      category: "Shoulder Bags",
      image: Shoulder3,
      rating: 4.9,
    },
    {
      id: 12,
      name: "Modern Shoulder Bag",
      price: 55,
      category: "Shoulder Bags",
      image: Shoulder4,
      rating: 4.7,
    },

    
    {
      id: 13,
      name: "Large Travel Bag",
      price: 75,
      category: "Travel Bags",
      image: Travel1,
      rating: 4.8,
    },
    {
      id: 14,
      name: "Weekend Travel Bag",
      price: 65,
      category: "Travel Bags",
      image: Travel2,
      rating: 4.7,
    },
    {
      id: 15,
      name: "Leather Travel Bag",
      price: 85,
      category: "Travel Bags",
      image: Travel3,
      rating: 4.9,
    },
    {
      id: 16,
      name: "Adventure Travel Bag",
      price: 90,
      category: "Travel Bags",
      image: Travel4,
      rating: 4.6,
    },
  ];


  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

 
  let filteredProducts = products.filter((product) => {
    const matchCategory = category === "All" || product.category === category;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

 
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  
  const handleAddToCart = (product) => {
    addToCart(product);
    alert(product.name + " added to cart!");
  };

  
  const viewDetails = (product) => {
    alert(
      "Product: " +
        product.name +
        "\nPrice: $" +
        product.price +
        "\nCategory: " +
        product.category +
        "\nRating: " +
        product.rating,
    );
  };

  return (
    <div className="collection-page">
     
      <section className="collection-hero">
        <h1>Our Collection</h1>
        <p>Discover beautiful bags that match your style and personality.</p>

        <a href="#products" className="hero-btn">
          Explore Collection
        </a>
      </section>

      
      <section className="category-section">
        <h2>Shop By Category</h2>
        <p>Find the perfect bag for every occasion</p>

        <div className="category-buttons">
          {["All", "Handbags", "Backpacks", "Shoulder Bags", "Travel Bags"].map(
            (item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ),
          )}
        </div>
      </section>

     
      <section className="products-section" id="products">
        <div className="products-heading">
          <div>
            <h2>Our Products</h2>
            <p>Explore our latest bag collection</p>
          </div>

          
          <div className="product-controls">
            <input
              type="text"
              placeholder="Search bags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        
        <div className="product-container">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-badge">Featured</span>
                </div>

                <div className="product-info">
                  <p className="product-category">{product.category}</p>

                  <h3>{product.name}</h3>

                  <p className="product-rating">★ {product.rating}</p>

                  <p className="product-price">${product.price}</p>

                  <div className="product-buttons">
                    <button
                      className="cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="details-btn"
                      onClick={() => viewDetails(product)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-products">No products found!</p>
          )}
        </div>

        
        <p className="cart-count">Cart Items: {totalItems}</p>
      </section>

      
      <section className="offer-section">
        <div>
          <h2>Special Offer!</h2>
          <p>Get 20% Off on Selected Bags. Upgrade your style today!</p>
          <a href="#products">Shop Now</a>
        </div>
      </section>
    </div>
  );
}

export default Collection;
