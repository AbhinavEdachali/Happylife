import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full h-[100px] p-2 bg-transparent text-black shadow-none px-4">
      <div className="container-fluid flex justify-between items-center">
        
        {/* Logo and Title */}
        <h1 className="text-2xl font-bold uppercase tracking-wide m-0">
          <span className="text-primary">Happy </span>
          <span className="text-white">Life</span>
        </h1>

        {/* Navbar */}
        <nav>
          <ul className="flex flex-row gap-4">
            <li className="nav-item">
              <a className="text-white" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="text-white" href="/Aboutus">About Us</a>
            </li>
            <li className="nav-item">
              <a className="text-white" href="/contact-us">Contact Us</a>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Account
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="loginpage">Login</a></li>
                <li><a className="dropdown-item" href="#">Sign Up</a></li>
              
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
