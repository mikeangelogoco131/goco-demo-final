import React from "react";
import { Link } from "react-router-dom";
import "../../sass/components/Navbar.scss";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="logo">My Demo</h2>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/contact-manager">Manage Contacts</Link></li>
            </ul>
        </nav>
    );
}
