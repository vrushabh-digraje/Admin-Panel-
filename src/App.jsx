import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout'; // Path fixed
import Dashboard from './pages/Dashboard';       // Path fixed
import Users from './pages/Users';               // Path fixed
import Settings from './pages/Settings';         // Path fixed

function App() {
  return (
    <Router>
      <AdminLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AdminLayout>
    </Router>
  );
}

export default App;