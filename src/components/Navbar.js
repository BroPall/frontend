import React from 'react';
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark fixed-top mt-3">
      <div className="container d-flex justify-content-center">
        <div className="navbar-glass-pane">
          <ul className="navbar-nav">
            <li className="nav-item"><Link className="nav-link-custom" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link-custom" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link-custom" to="/journey">Journey</Link></li>
            <li className="nav-item"><Link className="nav-link-custom" to="/skills">Skills</Link></li>
            <li className="nav-item"><Link className="nav-link-custom" to="/design">Design</Link></li>
            <li className="nav-item"><Link className="nav-link-custom" to="/guestbook">Guestbook</Link></li>
            <li className="nav-item"><Link className="nav-link-custom" to="/reviews">Reviews</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;