import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { userService } from '../../Services/api';
import UserForm from '../../Components/Users/UserForm';

const UserAdd = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await userService.addUser(formData);
      // Mock success and redirect
      navigate('/users', { state: { message: 'User successfully created!' } });
    } catch (err) {
      setError(err.message || 'Failed to create user');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/users" className="back-link">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Add New User</h1>
            <p className="page-subtitle">Fill in the information below to create a new user profile.</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      <div style={{ maxWidth: '800px' }}>
        <UserForm onSubmit={handleSubmit} isLoading={isSubmitting} />
      </div>
    </div>
  );
};

export default UserAdd;
