import React, { useState, useEffect } from 'react';
import './Navbar.scss';

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(false);

    // Toggle class on the body tag whenever darkMode state changes
    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-contents"><i className="fa-brands fa-apple"></i></div>
                <div className="nav-contents">Store</div>
                <div className="nav-contents">Mac</div>
                <div className="nav-contents">iPad</div>
                <div className="nav-contents">iPhone</div>
                <div className="nav-contents">Watch</div>
                <div className="nav-contents">Support</div>
                
                {/* Theme Toggle Icon */}
                <div className="nav-contents theme-toggle" onClick={() => setDarkMode(!darkMode)}>
                    <i className={darkMode ? "ri-sun-line" : "ri-moon-line"}></i>
                </div>
                
                <div className="nav-contents"><i className="fa-solid fa-magnifying-glass"></i></div>
                <div className="nav-contents"><i className="ri-shopping-bag-line"></i></div>
            </div>
        </nav>
    );
}

export default Navbar;  