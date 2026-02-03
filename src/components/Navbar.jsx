import React from 'react';

const Navbar = ({ onToggle }) => (
  <nav className="navbar navbar-light bg-white border-bottom shadow-sm px-3">
    <div className="d-flex align-items-center">
      {/* Toggle button visible only on Mobile/Tablet */}
      <button className="btn btn-outline-dark d-md-none me-3" onClick={onToggle}>
        <i className="bi bi-list"></i> ☰
      </button>
      <span className="navbar-brand mb-0 h1 fw-bold text-primary">AdminPro</span>
    </div>
    <div className="ms-auto">
      <button className="btn btn-sm btn-danger rounded-pill px-3">Logout</button>
    </div>
  </nav>
);

export default Navbar;