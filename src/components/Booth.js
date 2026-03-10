import React from "react";

function Booth({ company }) {
  return (
    <div className="booth bg-white p-4 rounded-lg shadow hover:shadow-md transition">
      <h3 className="text-lg font-semibold mb-1">{company.name}</h3>
      <p className="text-sm mb-3">{company.description}</p>
      <div className="space-x-2">
        <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
          Submit Resume
        </button>
        <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
          Chat with Recruiter
        </button>
      </div>
    </div>
  );
}

export default Booth;