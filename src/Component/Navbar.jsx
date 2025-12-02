import React from 'react';
import { Link } from "react-router-dom";
import '../styles/Navbar.css';
import logo_light from '/logoNav1_light.png';
import logo_dark from '/logoNav1_dark.png';
import toogle_light from '/iconLight.png';
import toogle_Dark from '/iconDark.png';


export default function Navbar({theme , setTheme}) {
    const toggle_mode = () =>{
        theme == 'light'? setTheme('dark'): setTheme('light');
    }


    return (
        <div className='navbar'>
            <img src={theme == 'light' ? logo_light : logo_dark} alt='' className='logo' />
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
            <img  onClick={()=>{toggle_mode()}} src={theme == 'light' ? toogle_light: toogle_Dark} alt="" className='toggle-icon'/>







        </div>
    )
}