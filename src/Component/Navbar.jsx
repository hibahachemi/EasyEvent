import React from 'react';
import { Link } from "react-router-dom";
import '../styles/Navbar.css';
export default function Navbar({theme , setTheme}) {
    const toggle_mode = () =>{
        theme == 'light'? setTheme('dark'): setTheme('light');
    }


    return (
        <div className='navbar'>
            <img src='/logoNav1.png' alt='' className='logo' />
            <ul>

                <li><strong>Schedule</strong></li>
                <li><strong>CountdownTimer</strong></li>
                <li><strong>Experts</strong></li>
                
            </ul>

            <div>
                <Link to="/Form">
                    <button className="login-btn">Join Us</button>
                </Link>
            </div>
            <img  onClick={()=>{toggle_mode()}} src="/iconDark.png" alt="" className='toggle-icon'/>







        </div>
    )
}