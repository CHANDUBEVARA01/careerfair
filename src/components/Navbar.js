import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md">
      <h2 className="text-lg font-semibold">Virtual Career Fair</h2>
      <div className="space-x-4">
        <Link className="hover:underline" to="/">Home</Link>
        <Link className="hover:underline" to="/fair">Career Fair</Link>
        <Link className="hover:underline" to="/login">Login</Link>
        <Link className="hover:underline" to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;