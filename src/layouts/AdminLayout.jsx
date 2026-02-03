import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const AdminLayout = ({ children }) => {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => setIsToggled(!isToggled);

  return (
    <div className={`d-flex ${isToggled ? 'toggled' : ''}`} id="wrapper">
      {/* Sidebar Wrapper */}
      <div id="sidebar-wrapper" className="bg-dark">
        <Sidebar />
      </div>

      {/* Page Content Wrapper */}
      <div id="page-content-wrapper" className="w-100 bg-light">
        {/* Pass the toggle function to the Navbar */}
        <Navbar onToggle={handleToggle} />
        
        <div className="container-fluid p-3 p-md-4">
          {children}
        </div>
      </div>

      {/* Mobile Overlay - Closes sidebar when clicking outside */}
      {isToggled && (
        <div 
          className="d-md-none position-fixed top-0 start-0 w-100 h-100 bg-dark opacity-50" 
          style={{ zIndex: 999 }}
          onClick={handleToggle}
        ></div>
      )}
    </div>
  );
};

export default AdminLayout;