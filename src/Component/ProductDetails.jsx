import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function ProductDetails() {
  const { id } = useParams();
  const [currentUser, setCurrentUser] = useState(null);
  const [result, setResult] = useState({
    id: null,
    product: null,
    error: '',
    isLoading: true
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`http://localhost:3000/api/products/${id}`, {
      credentials: 'include',
      signal: controller.signal
    })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load this product.');
        if (!response.ok) throw new Error(data.message || 'Unable to load this product.');
        setResult({ id, product: data.product, error: '', isLoading: false });
      })
      .catch((fetchError) => {
        if (fetchError.name === 'AbortError') return;
        setResult({ id, product: null, error: fetchError.message, isLoading: false });
      });

    return () => controller.abort();
  }, [id]);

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

  const isLoading = result.id !== id || result.isLoading;
  const ownerId = result.product?.owner?._id || result.product?.owner;
  const isOwner = Boolean(
    currentUser?._id && ownerId && String(currentUser._id) === String(ownerId)
  );
  const categoryPath = {
    Books: '/book',
    Notes: '/book',
    Electronics: '/electronics',
    Furniture: '/furniture',
    'Room Rental': '/room',
    Tiffin: '/tiffin',
    Clothing: '/clothing'
  }[result.product?.category] || '/categories';

  return (
    <main className="product-page">
      {isLoading ? (
        <p className="products-message">Loading product...</p>
      ) : result.error ? (
        <p className="products-message" role="alert">{result.error}</p>
      ) : result.product && (
        <article className="product-detail-card">
          <div className="product-detail-image-panel">
            <Link className="product-detail-back" to={categoryPath}>
              ← Back to category
            </Link>
            <ProductImage
              imageUrl={result.product.imageUrl}
              alt={result.product.name}
              className="product-detail-image"
            />
          </div>
          <div className="product-detail-content">
            <div className="product-detail-badges">
              <span>{result.product.category}</span>
              {result.product.condition && <span>{result.product.condition}</span>}
            </div>
            <h1>{result.product.name}</h1>
            {result.product.description && (
              <div className="product-description">
                <h3>Description</h3>
                <p>{result.product.description}</p>
              </div>
            )}
            <dl className="product-detail-meta">
              <div>
                <dt>Listing type</dt>
                <dd>{result.product.type || 'For sale'}</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>{result.product.phone || 'Not provided'}</dd>
              </div>
            </dl>
            <div className="product-purchase-panel">
              <div className="product-purchase-price">
                <span>Price</span>
                <strong>₹{result.product.price}</strong>
              </div>
              {isOwner ? (
                <span className="product-owner-label">This is your listing</span>
              ) : result.product.status === 'Sold' ? (
                <span className="sold-label">Sold</span>
              ) : (
                <div className="product-detail-actions">
                  <Link className="buy-now-btn" to={`/buy/${result.product._id}`}>
                    Buy now
                  </Link>
                  {result.product.phone && (
                    <a className="call-seller-btn" href={`tel:${result.product.phone}`}>
                      Call seller
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </article>
      )}
    </main>
  );
}

export default ProductDetails;
