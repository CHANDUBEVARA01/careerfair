import React from "react";

function AdminDashboard() {
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <div className="space-x-3">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Organize Career Fair
        </button>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
          Manage Company Booths
        </button>
        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
          Handle Registrations
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;