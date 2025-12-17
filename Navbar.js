import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>💰 Personal Finance Tracker</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add">Add Transaction</Link>
      </div>
    </nav>
  );
}

export default Navbar;
