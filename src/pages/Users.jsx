import React from 'react';

const Users = () => (
  <div className="card shadow-sm border-0 p-4">
    <h4>User List</h4>
    <table className="table table-hover mt-3">
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>John Doe</td><td>Admin</td><td><span className="badge bg-success">Active</span></td></tr>
        <tr><td>Jane Smith</td><td>Editor</td><td><span className="badge bg-warning">Pending</span></td></tr>
      </tbody>
    </table>
  </div>
);

export default Users;