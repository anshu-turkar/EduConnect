
import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>Student<span>Hub</span></h2>
          <p>
            Everything students need in one place.
            Buy, Sell, Rent and Eat.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/marketplace">Marketplace</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Services</h3>
          <a href="/books">Buy & Sell Books</a>
          <a href="/rooms">Room Rental</a>
          <a href="/food">Tiffin Service</a>
        </div>

        <div className="footer-links">
          <h3>Follow Us</h3>
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">LinkedIn</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 StudentHub. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
