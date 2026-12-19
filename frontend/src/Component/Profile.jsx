import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readApiResponse } from '../api';

function Profile({ user, onUpdateProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPhone(user?.phone || '');
  }, [user]);

  const handleCancel = () => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPhone(user?.phone || '');
    setErrorMessage('');
    setSuccessMessage('');
    setIsEditing(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await fetch('http://localhost:3000/api/user/me', {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, phone })
      });
      const data = await readApiResponse(response, 'Unable to update profile.');

      if (!response.ok) {
        setErrorMessage(data.message || 'Unable to update profile.');
        return;
      }

      onUpdateProfile(data.user);
      setSuccessMessage(data.message || 'Profile updated successfully.');
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      setErrorMessage('Server connection failed.');
    }
  };

  const displayName = user?.name || 'Student';
  const initial = displayName.trim().charAt(0).toUpperCase();

  return (
    <main className="profile-container">
      <section className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar" aria-label={`${displayName}'s profile`}>
            {initial}
          </div>
          <div>
            <p className="profile-eyebrow">User Account</p>
            <h1>{displayName}</h1>
          </div>
        </div>

        {successMessage && <p className="profile-success">{successMessage}</p>}
        {errorMessage && <p className="profile-error">{errorMessage}</p>}

        {isEditing ? (
          <form className="profile-edit-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
            <label>
              Email Address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label>
              Phone Number
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
              />
            </label>
            <div className="profile-edit-actions">
              <button type="submit" className="profile-primary-btn">
                Save Changes
              </button>
              <button
                type="button"
                className="profile-secondary-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-details">
            <div className="profile-detail">
              <span>Full Name</span>
              <strong>{displayName}</strong>
            </div>
            <div className="profile-detail">
              <span>Email Address</span>
              <strong>{user?.email || '-'}</strong>
            </div>
            <div className="profile-detail">
              <span>Phone Number</span>
              <strong>{user?.phone || '-'}</strong>
            </div>
          </div>
        )}

        <div className="profile-actions">
          {!isEditing && (
            <button
              type="button"
              className="profile-primary-btn"
              onClick={() => {
                setErrorMessage('');
                setSuccessMessage('');
                setIsEditing(true);
              }}
            >
              Edit Profile
            </button>
          )}
          <Link to="/sell" className="profile-primary-btn">
            Sell a Product
          </Link>
          <Link to="/my-products" className="profile-secondary-btn">
            My Products
          </Link>
          <Link to="/" className="profile-secondary-btn">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Profile;
