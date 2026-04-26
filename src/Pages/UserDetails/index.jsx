import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Calendar, MapPin, Building, Globe } from 'lucide-react';
import { userService } from '../../Services/api';
import Loader from '../../Components/Common/Loader';
import './styles.css';

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const data = await userService.getUserById(id);
        setUser(data);
      } catch (err) {
        setError(err.message || 'Failed to load user details');
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (isLoading) return <Loader fullPage />;

  if (error || !user) {
    return (
      <div className="page-container">
        <div className="page-header">
          <Link to="/users" className="back-link">
            <ArrowLeft size={20} /> Back to Users
          </Link>
        </div>
        <div className="error-banner">
          {error || 'User not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <Link to="/users" className="back-link">
          <ArrowLeft size={20} /> Back to Users
        </Link>
      </div>

      <div className="profile-container">
        {/* Header Section */}
        <div className="profile-header">
          <div className="profile-avatar-large">
            {user.image ? (
              <img src={user.image} alt="Profile" className="avatar-img"/>
            ) : (
              <User size={64} />
            )}
          </div>
          <div className="profile-title-area">
            <h1>{user.firstName} {user.lastName}</h1>
            <div className="profile-badges">
              <span className={`role-badge ${user.role?.toLowerCase() === 'admin' ? 'role-admin' : 'role-user'}`}>
                {user.role || 'user'}
              </span>
              <span className="status-badge">Active</span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="profile-content">
          <div className="info-card">
            <h3>Contact Information</h3>
            <div className="info-list">
              <div className="info-item">
                <Mail className="info-item-icon" />
                <div>
                  <label>Email Address</label>
                  <p>{user.email || 'N/A'}</p>
                </div>
              </div>
              <div className="info-item">
                <Phone className="info-item-icon" />
                <div>
                  <label>Phone Number</label>
                  <p>{user.phone || 'N/A'}</p>
                </div>
              </div>
              <div className="info-item">
                <Globe className="info-item-icon" />
                <div>
                  <label>Website / Domain</label>
                  <p>{user.domain || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Personal Details</h3>
            <div className="info-list">
              <div className="info-item">
                <Calendar className="info-item-icon" />
                <div>
                  <label>Age & Birth Date</label>
                  <p>{user.age ? `${user.age} yrs (${user.birthDate})` : 'N/A'}</p>
                </div>
              </div>
              <div className="info-item">
                <Building className="info-item-icon" />
                <div>
                  <label>Company / Department</label>
                  <p>{user.company?.name || 'N/A'} {user.company?.department ? `(${user.company.department})` : ''}</p>
                </div>
              </div>
              <div className="info-item">
                <MapPin className="info-item-icon" />
                <div>
                  <label>Location</label>
                  <p>{user.address?.city || 'N/A'}, {user.address?.state || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
