import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <span className="logo-gradient">RAJAT DUBEY</span>
        </Link>

        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} strokeWidth={1.5} /> : <Menu size={32} strokeWidth={1.5} />}
        </div>

        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
          <li className="nav-item">
            <Link to="/" className="nav-links" onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/media" className="nav-links" onClick={() => setIsOpen(false)}>Videos</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-links" onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-links nav-btn" onClick={() => setIsOpen(false)}>Book Now</Link>
          </li>
        </ul>

        <div className="nav-socials desktop-only">
          <a href="https://youtube.com/@rajatdubey?si=NVX2vClOj0E0yIPu" target="_blank" rel="noopener noreferrer">
            <FaYoutube size={20} />
          </a>
          <a href="https://www.instagram.com/rajatdubey2_official?igsh=MWRwMWtncGxmd3BpYg==" target="_blank" rel="noopener noreferrer">
            <FaInstagram size={20} />
          </a>
          <a href="tel:7903817049" className="nav-phone">
            <Phone size={16} />
            <span>7903817049</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
