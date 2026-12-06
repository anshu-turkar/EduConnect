import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { readApiResponse } from '../api';

function Tiffin({ user }) {
  const [tiffins, setTiffins] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    maxPrice: '',
    priceType: 'monthly',
    foodType: '',
    mealType: ''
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

    fetch(`http://localhost:3000/api/tiffins?${query}`, { signal: controller.signal })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load tiffin services.');
        if (!response.ok) throw new Error(data.message || 'Unable to load tiffin services.');
        setTiffins(data.tiffins);
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [activeFilters]);

  const isOwner = (tiffin) => {
    const ownerId = tiffin.owner?._id || tiffin.owner;
    return Boolean(user?._id && ownerId && String(user._id) === String(ownerId));
  };

  const handleDelete = async (tiffin) => {
    if (!window.confirm(`Delete "${tiffin.serviceName}"? This cannot be undone.`)) return;
    setDeletingId(tiffin._id);
    setError('');
    try {
      const response = await fetch(`http://localhost:3000/api/tiffins/${tiffin._id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await readApiResponse(response, 'Unable to delete this tiffin service.');
      if (!response.ok) throw new Error(data.message || 'Unable to delete this tiffin service.');
      setTiffins((currentTiffins) => currentTiffins.filter((item) => item._id !== tiffin._id));
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingId('');
    }
  };

  return (
    <main className="rental-explore-page tiffin-page">
      <header className="rental-explore-heading tiffin-heading">
        <div>
          <span className="listing-eyebrow">Good food, closer</span>
          <h1>Student tiffin services</h1>
          <p>Find fresh, affordable meals delivered around your campus.</p>
        </div>
        <Link className="listing-primary-link" to="/add-tiffin">＋ List a service</Link>
      </header>

      <form
        className="listing-filter-panel"
        onSubmit={(event) => {
          event.preventDefault();
          setActiveFilters(filters);
        }}
      >
        <label>
          <span>Delivery location</span>
          <input
            type="search"
            placeholder="Search a location"
            value={filters.location}
            onChange={(event) => setFilters({ ...filters, location: event.target.value })}
          />
        </label>
        <label>
          <span>Maximum price (₹)</span>
          <div className="listing-price-filter">
            <input
              type="number"
              min="0"
              placeholder="Any price"
              value={filters.maxPrice}
              onChange={(event) => setFilters({ ...filters, maxPrice: event.target.value })}
            />
            <select
              aria-label="Price period"
              value={filters.priceType}
              onChange={(event) => setFilters({ ...filters, priceType: event.target.value })}
            >
              <option value="monthly">Monthly</option>
              <option value="perDay">Per day</option>
            </select>
          </div>
        </label>
        <label>
          <span>Food type</span>
          <select
            value={filters.foodType}
            onChange={(event) => setFilters({ ...filters, foodType: event.target.value })}
          >
            <option value="">All food types</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
        </label>
        <label>
          <span>Meal type</span>
          <select
            value={filters.mealType}
            onChange={(event) => setFilters({ ...filters, mealType: event.target.value })}
          >
            <option value="">All meals</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Both">Lunch & dinner</option>
          </select>
        </label>
        <button className="listing-filter-button" type="submit">Apply filters</button>
      </form>

      {error && <p className="listing-page-error" role="alert">{error}</p>}
      {isLoading ? (
        <p className="products-message">Loading tiffin services...</p>
      ) : tiffins.length === 0 ? (
        <section className="listing-empty-state">
          <h2>No services found</h2>
          <p>Try changing your filters or add the first tiffin service listing.</p>
          <Link className="listing-primary-link" to="/add-tiffin">List a service</Link>
        </section>
      ) : (
        <section className="rental-card-grid" aria-label="Tiffin services">
          {tiffins.map((tiffin) => (
            <article className="rental-card tiffin-rental-card" key={tiffin._id}>
              <Link className="rental-card-image" to={`/tiffin/${tiffin._id}`}>
                <ProductImage imageUrl={tiffin.images?.[0]} alt={tiffin.serviceName} />
              </Link>
              <div className="rental-card-body">
                <div className="rental-card-tags">
                  <span>{tiffin.foodType}</span>
                  <span>{tiffin.mealType}</span>
                </div>
                <h2><Link to={`/tiffin/${tiffin._id}`}>{tiffin.serviceName}</Link></h2>
                <p className="rental-card-location">{tiffin.deliveryLocation}</p>
                <p className="rental-card-price">₹{Number(tiffin.monthlyPrice).toLocaleString('en-IN')} <small>/ month</small></p>
                <p className="rental-card-daily-price">₹{Number(tiffin.perDayPrice).toLocaleString('en-IN')} per day</p>
                <div className="rental-card-actions">
                  <Link className="listing-secondary-link" to={`/tiffin/${tiffin._id}`}>View details</Link>
                  {isOwner(tiffin) && (
                    <>
                      <Link className="listing-owner-link" to={`/edit-tiffin/${tiffin._id}`}>Edit</Link>
                      <button
                        className="listing-delete-button"
                        type="button"
                        disabled={deletingId === tiffin._id}
                        onClick={() => handleDelete(tiffin)}
                      >
                        {deletingId === tiffin._id ? 'Deleting...' : 'Delete'}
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

export default Tiffin;
