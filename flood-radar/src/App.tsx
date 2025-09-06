import React, { useState } from "react";
import "./App.css";

function App() {
  const [fabOpen, setFabOpen] = useState(false);

  return (
    <div className="container">
      {/* Header */}
      <h1 className="mb-3" style={{ fontSize: "1.5rem" }}>
        <strong>Flood Radar</strong>
      </h1>

      {/* Map Container */}
      <div className="card mb-3 shadow-sm" style={{ height: "20rem" }}>
        <div className="card-body d-flex justify-content-center align-items-center text-secondary">
          [ Map Placeholder ]
        </div>
      </div>

      {/* Analytics Section */}
      <div className="card mb-3 shadow-sm">
        <div className="card-body">
          <h2 className="h6 mb-3"><strong>Analytics</strong></h2>
          <ul className="list-unstyled mb-0">
            <li>Reports today: <strong>12</strong></li>
            <li>Severity: 🟢 5 | 🟡 4 | 🔴 3</li>
            <li>Top areas: Sudirman, Diponegoro, MT Haryono</li>
          </ul>
        </div>
      </div>

      {/* Feed Section */}
      <div className="card mb-5 shadow-sm">
        <div className="card-body">
          <h2 className="h6 mb-3"><strong>Latest Reports</strong></h2>
          <div className="mb-2 p-2 border rounded">
            <small>📍 Sudirman — 10 mins ago</small>
            <p className="mb-0">Water knee-deep, avoid!</p>
          </div>
          <div className="mb-2 p-2 border rounded">
            <small>📍 Diponegoro — 20 mins ago</small>
            <p className="mb-0">Moderate traffic, water ankle-deep.</p>
          </div>
        </div>
      </div>

      {/* Floating FAB + Menu */}
      <div className="fab-container">
        {fabOpen && (
          <div className="fab-menu">
            <button className="btn btn-light fab-sub">
              📷 Quick Photo
            </button>
            <button className="btn btn-light fab-sub">
              📍 Share Location
            </button>
            <button className="btn btn-light fab-sub">
              📝 New Report
            </button>
          </div>
        )}

        <button
          className="btn btn-primary floating-btn"
          onClick={() => setFabOpen(!fabOpen)}
        >
          {fabOpen ? "×" : "+"}
        </button>
      </div>
    </div>
  );
}

export default App;
