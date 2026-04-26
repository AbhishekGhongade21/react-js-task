import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Shield } from 'lucide-react';
import Input from '../Common/Input';
import Button from '../Common/Button';
import './UserForm.css';

const UserForm = ({ initialData, onSubmit, isLoading, isEdit = false }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'user',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        role: initialData.role?.toLowerCase() === 'admin' ? 'admin' : 'user',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName || formData.firstName.length < 3) {
      newErrors.firstName = 'First name must be at least 3 characters';
    }
    if (!formData.lastName) {
      newErrors.lastName = 'Last name is required';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const phoneRegex = /^\d{10}$/;
    if (!formData.phone || !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Phone must be exactly 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <Input 
          id="firstName"
          name="firstName"
          label="First Name *"
          placeholder="John"
          value={formData.firstName}
          onChange={handleChange}
          error={errors.firstName}
          icon={User}
        />
        <Input 
          id="lastName"
          name="lastName"
          label="Last Name *"
          placeholder="Doe"
          value={formData.lastName}
          onChange={handleChange}
          error={errors.lastName}
          icon={User}
        />
        <Input 
          id="email"
          name="email"
          label="Email Address *"
          type="email"
          placeholder="john.doe@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          icon={Mail}
        />
        <Input 
          id="phone"
          name="phone"
          label="Phone Number (10 digits) *"
          placeholder="1234567890"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          icon={Phone}
        />
        
        <div className="input-group">
          <label htmlFor="role" className="input-label">Role *</label>
          <div className="input-wrapper">
            <Shield className="input-icon" size={18} />
            <select
              id="role"
              name="role"
              className="input-field with-icon"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="form-actions">
        <Button 
          type="submit" 
          variant="primary" 
          isLoading={isLoading}
          className="submit-btn"
        >
          {isEdit ? 'Update User' : 'Create User'}
        </Button>
      </div>
    </form>
  );
};

export default UserForm;
