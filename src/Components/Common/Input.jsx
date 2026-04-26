import React from 'react';
import './Input.css';

const Input = ({ 
  label, 
  error, 
  id, 
  className = '', 
  type = 'text',
  icon: Icon,
  ...props 
}) => {
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <div className="input-wrapper">
        {Icon && <Icon className="input-icon" size={18} />}
        <input 
          id={id}
          type={type}
          className={`input-field ${Icon ? 'with-icon' : ''} ${error ? 'input-error' : ''}`}
          {...props}
        />
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default Input;
