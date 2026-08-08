import React, { useState } from "react";
import { assets, menuLinks } from "./assets/assets";
import { Link } from "react-router-dom";

function Nav() {
  const [search, setSearch] = useState("");

  return (
    <nav className="w-full shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Logo */}
        <div>
          <img src={assets.logo} alt="Logo" className="h-10" />
        </div>

        {/* Menu */}
        <ul className="flex flex-wrap justify-center gap-6 text-lg text-gray-600">
          <li>
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/car" className="hover:text-blue-600">
              Cars
            </Link>
          </li>
          <li>
            <Link to="/myBookings" className="hover:text-blue-600">
              My Bookings
            </Link>
            
          </li>
          
        </ul>

        {/* Search */}
        <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 w-full sm:w-80 lg:w-72">
          <input
            type="text"
            placeholder="Search Car"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none"
          />
          <img
            src={assets.search_icon}
            alt="Search"
            className="w-5 h-5 cursor-pointer"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button className="text-gray-600 hover:text-blue-600">
            <Link to="/dashboard">
        Dashboard
      </Link>
          </button>

          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Nav;