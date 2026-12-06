import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function RoomDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState({ id: null, room: null, error: '', isLoading: true });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`http://localhost:3000/api/rooms/${id}`, {
      signal: controller.signal,
      credentials: 'include'
    })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load this room.');
        if (!response.ok) throw new Error(data.message || 'Unable to load this room.');
        setResult({ id, room: data.room, error: '', isLoading: false });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setResult({ id, room: null, error: error.message, isLoading: false });
        }
      });

    return () => controller.abort();
  }, [id]);

  const isLoading = result.id !== id || result.isLoading;
  const room = result.room;
  const ownerId = room?.owner?._id || room?.owner;
  const isOwner = Boolean(user?._id && ownerId && String(user._id) === String(ownerId));

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${room.title}"? This cannot be undone.`)) return;
    try {
      const response = await fetch(`http://localhost:3000/api/rooms/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await readApiResponse(response, 'Unable to delete this room.');
      if (!response.ok) throw new Error(data.message || 'Unable to delete this room.');
      navigate('/room');
    } catch (error) {
      setResult((current) => ({ ...current, error: error.message }));
    }
  };

  if (isLoading) return <main className="listing-detail-page"><p className="products-message">Loading room...</p></main>;
  if (result.error && !room) return <main className="listing-detail-page"><p className="listing-page-error" role="alert">{result.error}</p></main>;
  if (!room) return null;

  return (
    <main className="listing-detail-page">
      <Link className="listing-back-link" to="/room">← Back to rooms</Link>
      {result.error && <p className="listing-page-error" role="alert">{result.error}</p>}
      <article className="listing-detail-card">
        <section className="listing-detail-gallery" aria-label="Room images">
          {(room.images || []).map((imageUrl, index) => (
            <ProductImage
              className={index === 0 ? 'listing-detail-image listing-detail-image-primary' : 'listing-detail-image'}
              imageUrl={imageUrl}
              alt={`${room.title} photo ${index + 1}`}
              key={imageUrl}
            />
          ))}
        </section>
        <section className="listing-detail-content">
          <div className="rental-card-tags">
            <span>{room.roomType}</span>
            <span>{room.availableSeats > 0 ? `${room.availableSeats} seats available` : 'Currently full'}</span>
          </div>
          <h1>{room.title}</h1>
          <p className="listing-detail-location">{room.location}</p>
          <p className="listing-detail-price">₹{Number(room.monthlyRent).toLocaleString('en-IN')} <small>/ month</small></p>

          <div className="listing-detail-section">
            <h2>About this room</h2>
            <p>{room.description}</p>
          </div>
          {room.facilities?.length > 0 && (
            <div className="listing-detail-section">
              <h2>Facilities</h2>
              <div className="listing-facilities">
                {room.facilities.map((facility) => <span key={facility}>{facility}</span>)}
              </div>
            </div>
          )}

          <div className="listing-contact-panel">
            <div>
              <span>Questions about this room?</span>
              <strong>{room.contactNumber}</strong>
            </div>
            <a className="listing-primary-link" href={`tel:${room.contactNumber}`}>Contact Owner</a>
          </div>
          {isOwner && (
            <div className="listing-detail-owner-actions">
              <Link className="listing-secondary-link" to={`/edit-room/${room._id}`}>Edit listing</Link>
              <button className="listing-delete-button" type="button" onClick={handleDelete}>Delete listing</button>
            </div>
          )}
        </section>
      </article>
    </main>
  );
}

export default RoomDetails;
