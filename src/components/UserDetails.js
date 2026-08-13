import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch specific user details when component mounts
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('User details could not be found');
        
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading profile details...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <Link to="/" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="container">
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/" className="btn btn-secondary">
          &larr; Back to Dashboard
        </Link>
      </div>

      <div className="details-card">
        <h2>Profile Details: {user.name}</h2>
        
        <div className="details-grid">
          {/* Section 1: Contact Information */}
          <div className="details-section">
            <h3>Contact Info</h3>
            
            <div className="details-row">
              <span className="details-label">Full Name</span>
              <span className="details-val">{user.name}</span>
            </div>
            
            <div className="details-row">
              <span className="details-label">Username</span>
              <span className="details-val">@{user.username || 'N/A'}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Email Address</span>
              <span className="details-val">
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </span>
            </div>

            <div className="details-row">
              <span className="details-label">Phone</span>
              <span className="details-val">{user.phone}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Website</span>
              <span className="details-val">
                <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                  {user.website || 'N/A'}
                </a>
              </span>
            </div>
          </div>

          {/* Section 2: Address Information */}
          <div className="details-section">
            <h3>Address</h3>
            
            <div className="details-row">
              <span className="details-label">Street</span>
              <span className="details-val">{user.address?.street || 'N/A'}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Suite</span>
              <span className="details-val">{user.address?.suite || 'N/A'}</span>
            </div>

            <div className="details-row">
              <span className="details-label">City</span>
              <span className="details-val">{user.address?.city || 'N/A'}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Zipcode</span>
              <span className="details-val">{user.address?.zipcode || 'N/A'}</span>
            </div>
          </div>

          {/* Section 3: Company Details */}
          <div className="details-section">
            <h3>Company</h3>
            
            <div className="details-row">
              <span className="details-label">Name</span>
              <span className="details-val">{user.company?.name || 'N/A'}</span>
            </div>

            <div className="details-row">
              <span className="details-label">Catch Phrase</span>
              <span className="details-val" style={{ fontStyle: 'italic' }}>
                "{user.company?.catchPhrase || 'N/A'}"
              </span>
            </div>

            <div className="details-row">
              <span className="details-label">BS</span>
              <span className="details-val">{user.company?.bs || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
