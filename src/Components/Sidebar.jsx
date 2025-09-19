// src/Components/Sidebar.js
import profilePic from "../assets/profile.jpg"; // image import
import React, { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUser,
  FaLaptopCode,
  FaBlog,
  FaEnvelope,
} from "react-icons/fa";
import "./Sidebar.css";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [imgError, setImgError] = useState(false);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
      <div className="sidebar-header">
        
        <h2 className="brand">{isOpen ? "MyApp" : ""}</h2>
        <button
          className="toggle-btn"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <ul className="menu">
        <li className="menu-item">
          <FaHome />
          {isOpen && <span className="menu-text">Home</span>}
        </li>
        <li className="menu-item">
          <FaUser />
          {isOpen && <span className="menu-text">About</span>}
        </li>
        <li className="menu-item">
          <FaLaptopCode />
          {isOpen && <span className="menu-text">Services</span>}
        </li>
        <li className="menu-item">
          <FaBlog />
          {isOpen && <span className="menu-text">Blog</span>}
        </li>
        <li className="menu-item">
          <FaEnvelope />
          {isOpen && <span className="menu-text">Contact</span>}
        </li>
      </ul>

      {/* Profile section at bottom */}
      <div className="profile-section" title="Profile">
        {!imgError ? (
          <img
            className="profile-picture"
            src={profilePic}
            alt="Bharati"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="profile-fallback">BN</div>
        )}

        {isOpen ? (
          <div className="profile-details">
            <p className="profile-name">Bharati Neel</p>
            <p className="profile-role">Web Developer</p>
          </div>
        ) : (
          <div className="profile-tooltip">Bharati Neel</div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
