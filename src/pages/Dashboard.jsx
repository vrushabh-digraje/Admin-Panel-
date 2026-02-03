import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

// Data for the graph
const data = [
  { month: 'Jan', revenue: 4000, users: 2400 },
  { month: 'Feb', revenue: 3000, users: 1398 },
  { month: 'Mar', revenue: 2000, users: 9800 },
  { month: 'Apr', revenue: 2780, users: 3908 },
  { month: 'May', revenue: 1890, users: 4800 },
  { month: 'Jun', revenue: 2390, users: 3800 },
];

const Dashboard = () => {
  return (
    <div className="container-fluid">
      {/* Responsive Cards Row */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 bg-primary text-white p-3">
            <h6 className="opacity-75">Monthly Revenue</h6>
            <h3>$45,200</h3>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 bg-success text-white p-3">
            <h6 className="opacity-75">Active Users</h6>
            <h3>1,250</h3>
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm border-0 bg-info text-white p-3">
            <h6 className="opacity-75">Completed Projects</h6>
            <h3>89%</h3>
          </div>
        </div>
      </div>

      {/* Responsive Graph Row */}
      <div className="row g-3">
        <div className="col-12">
          <div className="card shadow-sm border-0 p-3 p-md-4">
            <h5 className="mb-4">Revenue Performance</h5>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#0d6efd" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#0d6efd" 
                    fillOpacity={1} 
                    fill="url(#colorRev)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;