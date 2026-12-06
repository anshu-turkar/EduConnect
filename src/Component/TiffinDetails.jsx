import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function TiffinDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState({ id: null, tiffin: null, error: '', isLoading: true });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`http://localhost:3000/api/tiffins/${id}`, {
      signal: controller.signal,
      credentials: 'include'
    })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load this tiffin service.');
        if (!response.ok) throw new Error(data.message || 'Unable to load this tiffin service.');
        setResult({ id, tiffin: data.tiffin, error: '', isLoading: false });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setResult({ id, tiffin: null, error: error.message, isLoading: false });
        }
      });

    return () => controller.abort();
  }, [id]);

  const isLoading = result.id !== id || result.isLoading;
  const tiffin = result.tiffin;
  const ownerId = tiffin?.owner?._id || tiffin?.owner;
  const isOwner = Boolean(user?._id && ownerId && String(user._id) === String(ownerId));

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${tiffin.serviceName}"? This cannot be undone.`)) return;
    try {
      const response = await fetch(`http://localhost:3000/api/tiffins/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await readApiResponse(response, 'Unable to delete this tiffin service.');
      if (!response.ok) throw new Error(data.message || 'Unable to delete this tiffin service.');
      navigate('/tiffin');
    } catch (error) {
      setResult((current) => ({ ...current, error: error.message }));
    }
  };

  if (isLoading) return <main className="listing-detail-page"><p className="products-message">Loading tiffin service...</p></main>;
  if (result.error && !tiffin) return <main className="listing-detail-page"><p className="listing-page-error" role="alert">{result.error}</p></main>;
  if (!tiffin) return null;

  return (
    <main className="listing-detail-page">
      <Link className="listing-back-link" to="/tiffin">← Back to tiffin services</Link>
      {result.error && <p className="listing-page-error" role="alert">{result.error}</p>}
      <article className="listing-detail-card">
        <section className="listing-detail-gallery" aria-label="Food images">
          {(tiffin.images || []).map((imageUrl, index) => (
            <ProductImage
              className={index === 0 ? 'listing-detail-image listing-detail-image-primary' : 'listing-detail-image'}
              imageUrl={imageUrl}
              alt={`${tiffin.serviceName} food photo ${index + 1}`}
              key={imageUrl}
            />
          ))}
        </section>
        <section className="listing-detail-content">
          <div className="rental-card-tags">
            <span>{tiffin.foodType}</span>
            <span>{tiffin.mealType}</span>
          </div>
          <h1>{tiffin.serviceName}</h1>
          <p className="listing-detail-location">{tiffin.deliveryLocation}</p>
          <div className="listing-price-options">
            <div>
              <span>Monthly plan</span>
              <strong>₹{Number(tiffin.monthlyPrice).toLocaleString('en-IN')}</strong>
            </div>
            <div>
              <span>Per day</span>
              <strong>₹{Number(tiffin.perDayPrice).toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div className="listing-detail-section">
            <h2>About this service</h2>
            <p>{tiffin.description}</p>
          </div>

          <div className="listing-contact-panel">
            <div>
              <span>Want to know today's menu?</span>
              <strong>{tiffin.contactNumber}</strong>
            </div>
            <a className="listing-primary-link" href={`tel:${tiffin.contactNumber}`}>Contact Provider</a>
          </div>
          {isOwner && (
            <div className="listing-detail-owner-actions">
              <Link className="listing-secondary-link" to={`/edit-tiffin/${tiffin._id}`}>Edit listing</Link>
              <button className="listing-delete-button" type="button" onClick={handleDelete}>Delete listing</button>
            </div>
          )}
        </section>
      </article>
    </main>
  );
}

export default TiffinDetails;
