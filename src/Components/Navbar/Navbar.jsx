import React, { useState } from "react";
import { FaPlaneDeparture } from "react-icons/fa";
import AuthPopup from "./AuthPopup";
import { logout } from "../../api/auth"; // Ensure correct import path
import "./Navbar.scss";

const Navbar = ({ user, setUser }) => {  // ✅ Accept props
  const [showPopup, setShowPopup] = useState(false);

  const handleLogout = () => {
    logout();
    setUser(null);  // ✅ Update state immediately, no need to refresh
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          <FaPlaneDeparture size={40} color="#007bff" />
          <span className="logo-text">TravelGo</span>
        </div>
        <ul className="navbar-links">
          <li><a href="/">Packages</a></li>
          <li><a href="/shop">Shop</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/news">News</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>

        {user ? (
          <div className="user-info">
            <span className="user-name">Welcome, {user.name}!</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <button className="book-now-btn" onClick={() => setShowPopup(true)}>
            Book Now
          </button>
        )}
      </div>
      {showPopup && <AuthPopup setUser={setUser} closePopup={() => setShowPopup(false)} />} {/* ✅ Pass setUser */}
    </nav>
  );
};

export default Navbar;
