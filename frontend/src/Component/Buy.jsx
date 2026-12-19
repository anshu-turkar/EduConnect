import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function Buy() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [details, setDetails] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  useEffect(() => {
    Promise.all([
      fetch(`http://localhost:3000/api/products/${id}`, { credentials: 'include' }),
      fetch('http://localhost:3000/api/user/me', { credentials: 'include' })
    ])
      .then(async ([productResponse, userResponse]) => {
        const productData = await readApiResponse(productResponse, 'Unable to load product.');
        const userData = userResponse.ok
          ? await readApiResponse(userResponse, 'Unable to check login status.')
          : null;
        if (!productResponse.ok) throw new Error(productData.message || 'Unable to load product.');
        setProduct(productData.product);
        setCurrentUser(userData?.isLoggedIn ? userData.user : null);
        setDetails((previous) => ({
          ...previous,
          fullName: userData?.user?.name || '',
          phone: userData?.user?.phone ? String(userData.user.phone) : ''
        }));
      })
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleChange = (event) => {
    setDetails({ ...details, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, ...details })
      });
      const data = await readApiResponse(response, 'Unable to confirm order.');
      if (!response.ok) throw new Error(data.message || 'Unable to confirm order.');
      setSuccess(true);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const ownerId = product?.owner?._id || product?.owner;
  const isOwner = Boolean(
    currentUser?._id && ownerId && String(currentUser._id) === String(ownerId)
  );

  if (isLoading) return <main className="buy-page"><p className="products-message">Loading checkout...</p></main>;
  if (error && !product) return <main className="buy-page"><p className="products-message" role="alert">{error}</p></main>;
  if (success) {
    return (
      <main className="buy-page">
        <section className="buy-success">
          <div className="success-icon">✓</div>
          <h1>Order confirmed</h1>
          <p>Your order for <strong>{product.name}</strong> has been placed.</p>
          <Link to="/products">Continue shopping</Link>
        </section>
      </main>
    );
  }
  if (isOwner) {
    return (
      <main className="buy-page">
        <p className="products-message">You cannot buy your own product.</p>
      </main>
    );
  }
  if (!product) return null;

  return (
    <main className="buy-page">
      <div className="buy-heading">
        <p>Checkout</p>
        <h1>Delivery details</h1>
      </div>
      <div className="buy-layout">
        <form className="buy-form" onSubmit={handleSubmit}>
          <h2>Where should we deliver?</h2>
          <div className="buy-form-grid">
            <label>
              Full name
              <input name="fullName" value={details.fullName} onChange={handleChange} required />
            </label>
            <label>
              Phone number
              <input name="phone" value={details.phone} onChange={handleChange} pattern="[0-9]{10}" required />
            </label>
            <label className="buy-full-width">
              Address
              <textarea name="address" value={details.address} onChange={handleChange} rows="4" required />
            </label>
            <label>
              City
              <input name="city" value={details.city} onChange={handleChange} required />
            </label>
            <label>
              State
              <input name="state" value={details.state} onChange={handleChange} required />
            </label>
            <label>
              PIN code
              <input name="pincode" value={details.pincode} onChange={handleChange} pattern="[0-9]{6}" required />
            </label>
          </div>
          {error && <p className="sell-error" role="alert">{error}</p>}
          <button className="confirm-order-btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Confirming...' : 'Confirm purchase'}
          </button>
          <button className="buy-back-btn" type="button" onClick={() => navigate(-1)}>Go back</button>
        </form>

        <aside className="buy-summary">
          <h2>Order summary</h2>
          <ProductImage imageUrl={product.imageUrl} alt={product.name} />
          <h3>{product.name}</h3>
          <p>{product.category} · {product.condition}</p>
          <div className="buy-summary-total">
            <span>Total</span>
            <strong>₹{product.price}</strong>
          </div>
          <p className="payment-note">Payment: Cash on Delivery</p>
        </aside>
      </div>
    </main>
  );
}

export default Buy;
