import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { userService } from '../../Services/api';
import UserForm from '../../Components/Users/UserForm';
import Loader from '../../Components/Common/Loader';

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await userService.updateUser(id, formData);
      navigate('/users', { state: { message: 'User successfully updated!' } });
    } catch (err) {
      setError(err.message || 'Failed to update user');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <Loader fullPage />;

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/users" className="back-link">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Edit User</h1>
            <p className="page-subtitle">Update information for {user?.firstName} {user?.lastName}.</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {!user && !error ? (
        <div className="empty-state">
          <h3>User not found</h3>
        </div>
      ) : (
        <div style={{ maxWidth: '800px' }}>
          <UserForm 
            initialData={user} 
            onSubmit={handleSubmit} 
            isLoading={isSubmitting} 
            isEdit={true} 
          />
        </div>
      )}
    </div>
  );
};

export default UserEdit;
