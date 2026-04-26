import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Users } from 'lucide-react';

import UserList from './Pages/UserList';
import UserAdd from './Pages/UserAdd';
import UserEdit from './Pages/UserEdit';
import UserDetails from './Pages/UserDetails';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar">
          <div className="nav-brand">
            <Users size={28} color="var(--accent-primary)" />
            <span>TASK</span> UI
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/add" element={<UserAdd />} />
            <Route path="/users/edit/:id" element={<UserEdit />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="*" element={<Navigate to="/users" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
