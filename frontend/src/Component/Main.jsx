
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function Main() {
  const [products, setProducts] = useState([]);
  const [productsError, setProductsError] = useState('');
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/products')
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load products.');
        if (!response.ok) throw new Error(data.message || 'Unable to load products.');
        setProducts(data.products.slice(0, 3));
      })
      .catch((error) => setProductsError(error.message))
      .finally(() => setIsLoadingProducts(false));
  }, []);

  const categories = [
    { icon: "📚", name: "Books" },
    { icon: "💻", name: "Electronics" },
    { icon: "🪑", name: "Furniture" },
    { icon: "🏠", name: "Room Rental" },
    { icon: "🍱", name: "Tiffin Service" },
    { icon: "👕", name: "Clothing" }
  ];

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero-section">

        <div className="hero-text">
          <h1>
            Everything Students
            <span> Need in One Place.</span>
          </h1>

          <p>
            Buy. Sell. Rent. Eat.
            Your complete student marketplace.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="shop-btn">
              Shop Now
            </Link>

            <Link to="/categories" className="explore-btn">
              Explore Categories
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800"
            alt="Students studying together"
          />
        </div>

      </section>

      <section className="home-categories">

        <div className="section-heading">
          <h2>Popular Categories</h2>
          <p>Explore everything you need as a student</p>
        </div>

        <div className="category-list">

          {categories.map((item, index) => (
            <Link
              to="/categories"
              className="home-category-card"
              key={index}
            >
              <h1>{item.icon}</h1>
              <h3>{item.name}</h3>
            </Link>
          ))}

        </div>

      </section>

      <section className="featured-section">

        <div className="section-heading">
          <h2>Featured Products</h2>
          <p>Best products at affordable prices</p>
        </div>

        {isLoadingProducts ? (
          <p className="products-message">Loading products...</p>
        ) : productsError ? (
          <p className="products-message" role="alert">{productsError}</p>
        ) : products.length === 0 ? (
          <p className="products-message">No products have been posted yet.</p>
        ) : (
          <div className="featured-grid">
            {products.map((item) => (
              <article className="featured-card" key={item._id}>
                <ProductImage imageUrl={item.imageUrl} alt={item.name} />
                <div className="featured-details">
                  <h3>{item.name}</h3>
                  <h2>₹{item.price}</h2>
                  <Link to={`/products/${item._id}`}>View Product →</Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="view-all">
          <Link to="/products">View All Products →</Link>
        </div>

      </section>

      <section className="services-section">

        <div className="section-heading">
          <h2>Student Services</h2>
          <p>Everything to make student life easier</p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <h1>🏠</h1>
            <h3>Room Rental</h3>
            <p>Find affordable rooms near your college.</p>
                    <Link to="/room">Explore Now →</Link>

          </div>

          <div className="service-card">
            <h1>🍱</h1>
            <h3>Tiffin Services</h3>
            <p>Find affordable and healthy food services.</p>
            <Link to="/Tiffin">Explore Now →</Link>
          </div>

        </div>

      </section>

      <section className="why-section">

        <h2>Why Choose Student Marketplace?</h2>

        <div className="why-grid">

          <div>
            <h1>💰</h1>
            <h3>Affordable Prices</h3>
            <p>Student-friendly pricing.</p>
          </div>

          <div>
            <h1>🤝</h1>
            <h3>Easy Connection</h3>
            <p>Connect with other students.</p>
          </div>

          <div>
            <h1>🛍️</h1>
            <h3>Easy Shopping</h3>
            <p>Buy and sell in one place.</p>
          </div>

        </div>

      </section>




    </div>
  );
}

export default Main;

