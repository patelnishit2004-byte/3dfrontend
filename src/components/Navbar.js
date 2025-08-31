import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const navigate = useNavigate();
  const selectedMenu = useSelector((state) => state.menu?.selectedMenu || []);

  const categoryRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  // ✅ Scroll (drag) functionality for categories
  const handleMouseDown = (e) => {
    const slider = categoryRef.current;
    if (!slider) return;
    slider.isDown = true;
    slider.startX = e.pageX - slider.offsetLeft;
    slider.scrollLeftStart = slider.scrollLeft;
  };

  const handleMouseLeave = () => {
    if (categoryRef.current) categoryRef.current.isDown = false;
  };

  const handleMouseUp = () => {
    if (categoryRef.current) categoryRef.current.isDown = false;
  };

  const handleMouseMove = (e) => {
    const slider = categoryRef.current;
    if (!slider || !slider.isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - slider.startX) * 2; // scroll speed multiplier
    slider.scrollLeft = slider.scrollLeftStart - walk;
  };

  return (
    <nav className="navbar">
      {/* Left Logo */}
      <div className="navbar-logo">
        <Link to="/">Furniture</Link>
      </div>

      {/* Hamburger for Mobile */}
      <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Center Menu Links */}
      <ul className={isMenuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
            Admin
          </Link>
        </li>
        {user ? (
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </li>
        ) : (
          <li>
            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
              Login
            </Link>
          </li>
        )}

        {/* ✅ View Cart */}
        <li>
          <Link to="/menucard" onClick={() => setIsMenuOpen(false)}>
            🛒 View Cart
          </Link>
        </li>
      </ul>

     {/* Scrollable Categories */}
<div
  className="category-container"
  ref={categoryRef}
  onMouseDown={handleMouseDown}
  onMouseLeave={handleMouseLeave}
  onMouseUp={handleMouseUp}
  onMouseMove={handleMouseMove}
>
  <button className="category-button">Table</button>
  <button className="category-button">Bed</button>
  <button className="category-button">Sofa</button>
  <button className="category-button">Chair</button>
  <button className="category-button">Wardrobe</button>
</div>

    </nav>
  );
};

export default Navbar;
