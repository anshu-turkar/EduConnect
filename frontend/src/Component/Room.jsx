import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function Room({ user }) {
  const [rooms, setRooms] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    maxRent: '',
    roomType: '',
    availability: ''
  });
  const [activeFilters, setActiveFilters] = useState({});
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams(
      Object.entries(activeFilters).filter(([, value]) => value !== '')
    );
    setIsLoading(true);
    setError('');

    fetch(`http://localhost:3000/api/rooms?${query}`, { signal: controller.signal })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load rooms.');
        if (!response.ok) throw new Error(data.message || 'Unable to load rooms.');
        setRooms(data.rooms);
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [activeFilters]);

  const isOwner = (room) => {
    const ownerId = room.owner?._id || room.owner;
    return Boolean(user?._id && ownerId && String(user._id) === String(ownerId));
  };

  const handleDelete = async (room) => {
    if (!window.confirm(`Delete "${room.title}"? This cannot be undone.`)) return;
    setDeletingId(room._id);
    setError('');
    try {
      const response = await fetch(`http://localhost:3000/api/rooms/${room._id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await readApiResponse(response, 'Unable to delete this room.');
      if (!response.ok) throw new Error(data.message || 'Unable to delete this room.');
      setRooms((currentRooms) => currentRooms.filter((item) => item._id !== room._id));
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingId('');
    }
  };

  return (
    <main className="rental-explore-page room-page">
      <header className="rental-explore-heading room-heading">
        <div>
          <span className="listing-eyebrow">Student housing</span>
          <h1>Find your room</h1>
          <p>Discover student-friendly rooms, shared stays, and PGs near you.</p>
        </div>
        <Link className="listing-primary-link" to="/add-room">＋ List a room</Link>
      </header>

      <form
        className="listing-filter-panel"
        onSubmit={(event) => {
          event.preventDefault();
          setActiveFilters(filters);
        }}
      >
        <label>
          <span>Location</span>
          <input
            type="search"
            placeholder="Search a location"
            value={filters.location}
            onChange={(event) => setFilters({ ...filters, location: event.target.value })}
          />
        </label>
        <label>
          <span>Max monthly rent</span>
          <input
            type="number"
            min="0"
            placeholder="Any rent"
            value={filters.maxRent}
            onChange={(event) => setFilters({ ...filters, maxRent: event.target.value })}
          />
        </label>
        <label>
          <span>Room type</span>
          <select
            value={filters.roomType}
            onChange={(event) => setFilters({ ...filters, roomType: event.target.value })}
          >
            <option value="">All room types</option>
            <option value="Single">Single</option>
            <option value="Sharing">Sharing</option>
            <option value="PG">PG</option>
          </select>
        </label>
        <label>
          <span>Availability</span>
          <select
            value={filters.availability}
            onChange={(event) => setFilters({ ...filters, availability: event.target.value })}
          >
            <option value="">Any availability</option>
            <option value="available">Seats available</option>
            <option value="full">Currently full</option>
          </select>
        </label>
        <button className="listing-filter-button" type="submit">Apply filters</button>
      </form>

      {error && <p className="listing-page-error" role="alert">{error}</p>}
      {isLoading ? (
        <p className="products-message">Loading rooms...</p>
      ) : rooms.length === 0 ? (
        <section className="listing-empty-state">
          <h2>No rooms found</h2>
          <p>Try changing your filters or add the first room listing.</p>
          <Link className="listing-primary-link" to="/add-room">List a room</Link>
        </section>
      ) : (
        <section className="rental-card-grid" aria-label="Room listings">
          {rooms.map((room) => (
            <article className="rental-card room-rental-card" key={room._id}>
              <Link className="rental-card-image" to={`/room/${room._id}`}>
                <ProductImage imageUrl={room.images?.[0]} alt={room.title} />
              </Link>
              <div className="rental-card-body">
                <div className="rental-card-tags">
                  <span>{room.roomType}</span>
                  <span>{room.availableSeats > 0 ? `${room.availableSeats} seats left` : 'Full'}</span>
                </div>
                <h2><Link to={`/room/${room._id}`}>{room.title}</Link></h2>
                <p className="rental-card-location">{room.location}</p>
                <p className="rental-card-price">₹{Number(room.monthlyRent).toLocaleString('en-IN')} <small>/ month</small></p>
                <div className="rental-card-actions">
                  <Link className="listing-secondary-link" to={`/room/${room._id}`}>View details</Link>
                  {isOwner(room) && (
                    <>
                      <Link className="listing-owner-link" to={`/edit-room/${room._id}`}>Edit</Link>
                      <button
                        className="listing-delete-button"
                        type="button"
                        disabled={deletingId === room._id}
                        onClick={() => handleDelete(room)}
                      >
                        {deletingId === room._id ? 'Deleting...' : 'Delete'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Room;
