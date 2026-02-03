import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for the graph
const data = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 },
];

const Dashboard = () => (
  <div className="container-fluid">
    {/* Statistics Cards */}
    <div className="row g-4 mb-4">
      <div className="col-md-4">
        <div className="card shadow-sm border-0 bg-primary text-white p-3">
          <h5>Total Revenue</h5>
          <h3>$45,200</h3>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm border-0 bg-success text-white p-3">
          <h5>Active Users</h5>
          <h3>1,250</h3>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm border-0 bg-info text-white p-3">
          <h5>Active Projects</h5>
          <h3>15</h3>
        </div>
      </div>
    </div>

    {/* Graphical Chart Section */}
    <div className="row">
      <div className="col-12">
        <div className="card shadow-sm border-0 p-4">
          <h5 className="mb-4">Revenue Growth (Monthly)</h5>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#0d6efd" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Dashboard;