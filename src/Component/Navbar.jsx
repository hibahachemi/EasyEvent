import React from 'react';
import {Link} from  "react-router-dom"
import '../styles/Navbar.css';
export default function Navbar() {
    return (
        <> 
            <nav className="nav">
                    <div className="nav-brand">
                        <Link to="/">EventEasy</Link>
                    </div>
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/events">Events</Link></li>
                        <li><Link to="/formulaire">S'inscrire</Link></li>
                    </ul>
            </nav>
        


        </>
    )
}