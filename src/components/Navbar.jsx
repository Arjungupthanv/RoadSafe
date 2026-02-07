import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand" onClick={closeMenu}>
                        <span className="brand-icon">🛡️</span>
                        <span className="brand-text">RoadSafe</span>
                    </Link>

                    <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                        <span className={`hamburger ${isOpen ? 'open' : ''}`}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>
                    </button>

                    <ul className={`navbar-menu ${isOpen ? 'open' : ''}`}>
                        <li>
                            <Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/map" className={`nav-link ${isActive('/map')}`} onClick={closeMenu}>
                                Danger Map
                            </Link>
                        </li>
                        <li>
                            <Link to="/weather" className={`nav-link ${isActive('/weather')}`} onClick={closeMenu}>
                                Weather Alerts
                            </Link>
                        </li>
                        <li>
                            <Link to="/safety-check" className={`nav-link ${isActive('/safety-check')}`} onClick={closeMenu}>
                                Safety Check
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={closeMenu}>
                                About
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
