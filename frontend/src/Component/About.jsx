
import React from 'react';

function About() {
  return (
    <div className="about-container">

      <div className="about-hero">
        <h1>About Student Marketplace</h1>
        <p>
          Everything Students Need in One Place.
          Buy, Sell, Rent and Connect with Students.
        </p>
      </div>

      <div className="about-content">

        <div className="about-text">
          <h2>Who We Are?</h2>
          <p>
            Student Marketplace is an online platform designed
            especially for students. Our aim is to make student
            life easier by providing everything in one place.
            Students can buy and sell second-hand products,
            find rooms for rent and explore affordable tiffin services.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700"
            alt="Students"
          />
        </div>

      </div>

      <div className="about-mission">

        <div className="mission-card">
          <h2>🎯 Our Mission</h2>
          <p>
            To provide students with an easy and affordable
            platform where they can find their daily needs.
          </p>
        </div>

        <div className="mission-card">
          <h2>🚀 Our Vision</h2>
          <p>
            To create a trusted student community where
            students can connect, share and grow together.
          </p>
        </div>

      </div>

      <div className="about-features">
        <h1>What We Offer</h1>

        <div className="features-grid">

          <div className="feature-card">
            <h2>📚</h2>
            <h3>Buy & Sell</h3>
            <p>Buy and sell second-hand books and products.</p>
          </div>

          <div className="feature-card">
            <h2>🏠</h2>
            <h3>Room Rental</h3>
            <p>Find affordable rooms and accommodation.</p>
          </div>

          <div className="feature-card">
            <h2>🍱</h2>
            <h3>Tiffin Service</h3>
            <p>Find affordable and healthy food services.</p>
          </div>

          <div className="feature-card">
            <h2>🤝</h2>
            <h3>Student Community</h3>
            <p>Connect with other students easily.</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default About;
