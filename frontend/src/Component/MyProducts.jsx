import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function MyProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState('');

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;

    setDeletingId(product._id);
    setError('');
    try {
      const response = await fetch(`http://localhost:3000/api/products/${product._id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await readApiResponse(response, 'Unable to delete product.');
      if (!response.ok) throw new Error(data.message || 'Unable to delete product.');
      setProducts((current) => current.filter((item) => item._id !== product._id));
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingId('');
    }
  };

  useEffect(() => {
    fetch('http://localhost:3000/api/products/mine', { credentials: 'include' })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load your products.');
        if (!response.ok) throw new Error(data.message || 'Unable to load your products.');
        setProducts(data.products);
      })
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <main className="products-container">
      <div className="products-heading">
        <h1>My Products</h1>
        <p>Manage the products you have posted</p>
      </div>
      {isLoading ? (
        <p className="products-message">Loading your products...</p>
      ) : error ? (
        <p className="products-message" role="alert">{error}</p>
      ) : products.length === 0 ? (
        <p className="products-message">
          You have not posted any products yet. <Link to="/sell">Sell a product</Link>
        </p>
      ) : (
        <div className="products-grid">
          {products.map((item) => (
            <article className="product-card my-product-card" key={item._id}>
              <Link to={`/products/${item._id}`}>
                <ProductImage imageUrl={item.imageUrl} alt={item.name} />
              </Link>
              <div className="product-details">
                <span>{item.category}</span>
                <h2>{item.name}</h2>
                <h3>₹{item.price}</h3>
                {item.status === 'Sold' && <span className="sold-label">Sold</span>}
                <div className="my-product-actions">
                  <Link className="edit-product-btn" to={`/edit-product/${item._id}`}>
                    Edit
                  </Link>
                  <button
                    className="delete-product-btn"
                    type="button"
                    onClick={() => handleDelete(item)}
                    disabled={deletingId === item._id}
                  >
                    {deletingId === item._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyProducts;
