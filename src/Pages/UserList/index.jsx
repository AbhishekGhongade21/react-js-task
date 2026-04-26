import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';
import { userService } from '../../Services/api';
import UserCard from '../../Components/Users/UserCard';
import Button from '../../Components/Common/Button';
import Loader from '../../Components/Common/Loader';
import Modal from '../../Components/Common/Modal';
import './styles.css';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const [successMessage, setSuccessMessage] = useState(location.state?.message || null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchUsers();
    
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage(null);
        window.history.replaceState({}, document.title);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAllUsers(30, 0);
      setUsers(data.users || []);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (user) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!userToDelete) return;
    
    try {
      setIsDeleting(true);
      await userService.deleteUser(userToDelete.id);
      
      setUsers(users.filter(u => u.id !== userToDelete.id));
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
    } catch (err) {
      alert('Failed to delete user');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      user.lastName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const role = user.role || 'user';
    const matchesRole = roleFilter === 'all' || role.toLowerCase() === roleFilter;
    
    return matchesSearch && matchesRole;
  });

  if (loading) return <Loader fullPage />;

  return (
    <div className="user-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manage your team members and their account permissions here.</p>
        </div>
        <Link to="/users/add">
          <Button icon={Plus}>Add User</Button>
        </Link>
      </div>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="success-banner" style={{
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderLeft: '4px solid var(--success)',
          padding: '1rem',
          color: 'var(--success)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '2rem'
        }}>
          {successMessage}
        </div>
      )}

      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search users by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-box">
          <Filter size={18} className="filter-icon" />
          <select 
            value={roleFilter} 
            onChange={(e) => setRoleFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>
      </div>

      {filteredUsers.length === 0 && !loading && !error ? (
        <div className="empty-state">
          <h3>No users found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="users-grid">
          {filteredUsers.map(user => (
            <UserCard 
              key={user.id} 
              user={user} 
              onDelete={openDeleteModal} 
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete User"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button>
            <Button variant="danger" isLoading={isDeleting} onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <p>Are you sure you want to delete <strong>{userToDelete?.firstName} {userToDelete?.lastName}</strong>?</p>
        <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>
          This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
};

export default UserList;
