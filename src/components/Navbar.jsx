import React from 'react';

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-white bg-white shadow-sm px-4">
    <span className="navbar-brand mb-0 h1">Welcome Back</span>
    <div className="ms-auto">
      <button className="btn btn-outline-danger btn-sm">Logout</button>
    </div>
  </nav>
);

export default Navbar;