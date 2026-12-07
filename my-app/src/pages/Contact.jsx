import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [success, setSuccess] = useState(false);

 
  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    e.target.reset();
  };

  return (
    <div className="contact-page">
      
      <section className="contact-hero">
        <h1>
          Contact <span>Us</span>
        </h1>

        <p>We'd love to hear from you. Get in touch with us anytime!</p>
      </section>

      
      <section className="contact-info">
        <div className="contact-card">
          <div className="contact-icon">✉</div>

          <h3>Email Us</h3>

          <p>bagstore@gmail.com</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">☎</div>

          <h3>Call Us</h3>

          <p>+977 9800000000</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">⌖</div>

          <h3>Visit Us</h3>

          <p>Kathmandu, Nepal</p>
        </div>
      </section>

      
      <section className="contact-section">
        <div className="contact-description">
          <h2>Get In Touch</h2>

          <p>
            Have a question about our bags? Need help with an order? Send us a
            message and we will get back to you.
          </p>

          <div className="contact-detail">
            <h4>Email</h4>

            <p>bagstore@gmail.com</p>
          </div>

          <div className="contact-detail">
            <h4>Phone</h4>

            <p>+977 9800000000</p>
          </div>

          <div className="contact-detail">
            <h4>Address</h4>

            <p>Kathmandu, Nepal</p>
          </div>
        </div>

        
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>

            <input type="text" placeholder="Enter your name" required />

            <label>Your Email</label>

            <input type="email" placeholder="Enter your email" required />

            <label>Subject</label>

            <input type="text" placeholder="Enter subject" required />

            <label>Your Message</label>

            <textarea rows="5" placeholder="Write your message..." required />

            <button type="submit">Send Message</button>

            
            {success && (
              <p className="success-message">
                ✓ Your message has been sent successfully!
              </p>
            )}
          </form>
        </div>
      </section>

      
      <section className="location-section">
        <h2>Our Location</h2>

        <p>We are located in Kathmandu, Nepal.</p>

        <div className="location-box">
          <h3>📍 Kathmandu, Nepal</h3>

          <p>Visit us and explore our collection.</p>
        </div>
      </section>

      
      <section className="contact-faq">
        <h2>Frequently Asked Questions</h2>

        <div className="faq-container">
          <div className="faq-card">
            <h3>How can I place an order?</h3>

            <p>
              You can explore our collection and contact us to place an order.
            </p>
          </div>

          <div className="faq-card">
            <h3>Do you provide home delivery?</h3>

            <p>
              Yes, delivery options can be discussed when placing your order.
            </p>
          </div>

          <div className="faq-card">
            <h3>How can I contact customer support?</h3>

            <p>You can contact us through email or phone.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
