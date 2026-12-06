import { Link } from 'react-router-dom';

function Profile({ user }) {
  const name = user?.name || 'Student';
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <main className="profile-container">
      <section className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar" aria-label={`${name}'s profile`}>
            {initial}
          </div>
          <div>
            <p className="profile-eyebrow">User Account</p>
            <h1>{name}</h1>
          </div>
        </div>

        <div className="profile-details">
          <div className="profile-detail">
            <span>Full Name</span>
            <strong>{name}</strong>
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

        <div className="profile-actions">
          <Link to="/sell" className="profile-primary-btn">
            Sell a Product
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
