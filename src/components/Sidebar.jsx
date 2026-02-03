import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => (
  <div className="bg-dark text-white p-3" style={{ width: '250px' }}>
    <h4 className="text-center mb-4">Admin Panel</h4>
    <ul className="nav flex-column">
      <li className="nav-item mb-2">
        <Link to="/" className="nav-link text-white border-bottom border-secondary">Dashboard</Link>
      </li>
      <li className="nav-item mb-2">
        <Link to="/users" className="nav-link text-white border-bottom border-secondary">Users</Link>
      </li>
      <li className="nav-item mb-2">
        <Link to="/settings" className="nav-link text-white border-bottom border-secondary">Settings</Link>
      </li>
    </ul>
  </div>
);

export default Sidebar;