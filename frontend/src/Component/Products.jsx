
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/products', { credentials: 'include' })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load products.');
        if (!response.ok) throw new Error(data.message || 'Unable to load products.');
        setProducts(data.products);
      })
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    fetch('http://localhost:3000/api/user/me', { credentials: 'include' })
      .then(async (response) => {
        if (!response.ok) {
          setCurrentUser(null);
          return;
        }
        const data = await readApiResponse(response, 'Unable to check login status.');
        setCurrentUser(data.isLoggedIn ? data.user : null);
      })
      .catch(() => setCurrentUser(null));
  }, []);

  const isOwner = (product) => {
    const ownerId = product.owner?._id || product.owner;
    return Boolean(
      currentUser?._id && ownerId && String(currentUser._id) === String(ownerId)
    );
  };

  return (
    <div className="products-container">

      <div className="products-heading">
        <h1>Our Products</h1>
        <p>Find Everything You Need as a Student</p>
      </div>

      {isLoading ? (
        <p className="products-message">Loading products...</p>
      ) : error ? (
        <p className="products-message" role="alert">{error}</p>
      ) : products.length === 0 ? (
        <p className="products-message">No products have been posted yet.</p>
      ) : (
        <div className="products-grid">
          {products.map((item) => (
            <Link className="product-card" key={item._id} to={`/products/${item._id}`}>
              <ProductImage imageUrl={item.imageUrl} alt={item.name} />
              <div className="product-details">
                <span>{item.category}</span>
                <h2>{item.name}</h2>
                <h3>₹{item.price}</h3>
                <span className="product-card-cta">
                  {isOwner(item) ? 'Your listing' : 'Buy / View details'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

    </div>
  );
}

export default Products;

