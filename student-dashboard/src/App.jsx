import "./App.css";  
import React from "react";   

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="card">
      <div className="icon">{icon}</div>
      <div>
        <p className="title">{title}</p>
        <h3 className="value">{value}</h3>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1>Student Dashboard</h1>
        <p>Welcome back, Alex 👋</p>
      </div>

      {/* Stats */}
      <div className="stats">
        <StatCard title="GPA" value="3.8" icon="🏆" />
        <StatCard title="Attendance" value="92%" icon="📅" />
        <StatCard title="Assignments" value="5 Pending" icon="📋" />
        <StatCard title="Credits" value="72" icon="🎓" />
      </div>

      {/* Bottom Section */}
      <div className="bottom">
        <div className="box blue">
          <h2>📌 Upcoming Deadlines</h2>
          <ul>
            <li>DS Assignment - 20 April</li>
            <li>Math Quiz - 22 April</li>
            <li>Project Submission - 25 April</li>
          </ul>
        </div>

        <div className="box purple">
          <h2>📚 Courses</h2>
          <ul>
            <li>Data Structures And Algorithms</li>
            <li>Operating Systems</li>
            <li>DBMS</li>
            <li>Computer Networks</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;