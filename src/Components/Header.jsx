import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; 

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo"><Link to="/">MyStore</Link></h1>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/Cart">Cart</Link>
          <Link to="/Contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
export default Header;
