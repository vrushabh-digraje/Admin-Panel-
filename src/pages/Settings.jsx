import React from 'react';

const Settings = () => {
  return (
    <div className="container-fluid">
      <h2 className="mb-4">Settings</h2>
      
      <div className="row">
        {/* Profile Settings */}
        <div className="col-lg-6 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white py-3">
              <h5 className="mb-0">Profile Information</h5>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">Admin Name</label>
                  <input type="text" className="form-control" defaultValue="Vrushabh" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" defaultValue="admin@example.com" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Role</label>
                  <input type="text" className="form-control" value="Super Admin" disabled />
                </div>
                <button type="button" className="btn btn-primary">Update Profile</button>
              </form>
            </div>
          </div>
        </div>

        {/* System Preferences */}
        <div className="col-lg-6 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white py-3">
              <h5 className="mb-0">System Preferences</h5>
            </div>
            <div className="card-body">
              <div className="form-check form-switch mb-3">
                <input className="form-check-input" type="checkbox" id="emailNotifications" defaultChecked />
                <label className="form-check-label" htmlFor="emailNotifications">Email Notifications</label>
              </div>
              <div className="form-check form-switch mb-3">
                <input className="form-check-input" type="checkbox" id="darkMode" />
                <label className="form-check-label" htmlFor="darkMode">Enable Dark Mode</label>
              </div>
              <div className="form-check form-switch mb-3">
                <input className="form-check-input" type="checkbox" id="publicProfile" defaultChecked />
                <label className="form-check-label" htmlFor="publicProfile">Public Profile Visibility</label>
              </div>
              <hr />
              <h6>Security</h6>
              <button className="btn btn-outline-danger btn-sm">Change Password</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;