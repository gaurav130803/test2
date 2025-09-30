import React from 'react'
import logo from '../assets/image.jpeg'
import '../../src/App.css'
const Navbar = () => {
  return (
    <div className="navbar">
        <div className='image'><img src={logo} alt=""/></div>
        <div className="navbar_button">
            <div className='createaccount'>Create Flahy Account</div>
            <div className='login'>Login</div>
        </div>
    </div>
  )
}

export default Navbar