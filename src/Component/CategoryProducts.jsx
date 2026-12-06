import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function CategoryProducts({
  categories,
  heading,
  subtitle,
  pageClass,
  headingClass,
  containerClass,
  cardClass,
  infoClass,
  buttonClass
}) {
  const [products, setProducts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const categoryQuery = encodeURIComponent(categories.join(','));
    setProducts([]);
    setError('');
    setIsLoading(true);

    fetch(`http://localhost:3000/api/products?category=${categoryQuery}`, {
      signal: controller.signal
    })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load products.');
        if (!response.ok) throw new Error(data.message || 'Unable to load products.');
        setProducts(data.products);
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message);
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [categories.join('|')]);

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
    <div className={pageClass}>
      <div className={headingClass}>
        <h1>{heading}</h1>
        <p>{subtitle}</p>
      </div>

      {isLoading ? (
        <p className="products-message">Loading products...</p>
      ) : error ? (
        <p className="products-message" role="alert">{error}</p>
      ) : products.length === 0 ? (
        <p className="products-message">No products have been posted in this category yet.</p>
      ) : (
        <div className={containerClass}>
          {products.map((item) => (
            <article className={cardClass} key={item._id}>
              <Link
                className="category-product-image-link"
                to={`/products/${item._id}`}
                aria-label={`View details for ${item.name}`}
              >
                <ProductImage imageUrl={item.imageUrl} alt={item.name} />
              </Link>
              <div className={infoClass}>
                <span>{item.category}</span>
                <h2>{item.name}</h2>
                <h3>₹{item.price}</h3>
                {isOwner(item) ? (
                  <div className="category-card-actions">
                    <Link className={buttonClass} to={`/products/${item._id}`}>
                      View details
                    </Link>
                    <Link className={`${buttonClass} category-owner-action`} to={`/edit-product/${item._id}`}>
                      Edit listing
                    </Link>
                  </div>
                ) : item.status === 'Sold' ? (
                  <div className="category-card-actions">
                    <Link className={buttonClass} to={`/products/${item._id}`}>
                      View details
                    </Link>
                    <span className="category-sold-action">Sold</span>
                  </div>
                ) : (
                  <div className="category-card-actions">
                    <Link className={`${buttonClass} category-view-action`} to={`/products/${item._id}`}>
                      View details
                    </Link>
                    <Link className={buttonClass} to={`/buy/${item._id}`}>
                      Buy now
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryProducts;
