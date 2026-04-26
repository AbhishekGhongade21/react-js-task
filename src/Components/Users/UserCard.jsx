import React from 'react';
import { Edit2, Trash2, ChevronRight, User, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../Common/Button';
import './UserCard.css';

const UserCard = ({ user, onDelete }) => {
  return (
    <div className="user-card">
      <div className="user-card-header">
        <div className="user-avatar">
          <User size={24} />
        </div>
        <div className="user-title">
          <h3>{user.firstName} {user.lastName}</h3>
          <span className={`role-badge ${user.role?.toLowerCase() === 'admin' ? 'role-admin' : 'role-user'}`}>
            {user.role || 'user'}
          </span>
        </div>
      </div>
      
      <div className="user-card-body">
        <div className="info-row">
          <Mail size={16} className="info-icon" />
          <span className="info-text">{user.email}</span>
        </div>
        <div className="info-row">
          <Phone size={16} className="info-icon" />
          <span className="info-text">{user.phone}</span>
        </div>
      </div>
      
      <div className="user-card-footer">
        <div className="action-buttons">
          <Link to={`/users/edit/${user.id}`}>
            <Button variant="secondary" size="sm" icon={Edit2} aria-label="Edit user" />
          </Link>
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => onDelete(user)}
            aria-label="Delete user" 
          />
        </div>
        <Link to={`/users/${user.id}`} className="view-details-link">
          Details <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default UserCard;
