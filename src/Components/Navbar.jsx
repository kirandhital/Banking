import React, { useState, useEffect } from 'react';
import { LiaSearchDollarSolid } from "react-icons/lia";
import { AiOutlineLogout } from "react-icons/ai";
import { RxAvatar } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Allowed search terms + routes
  const searchRoutes = {
    home: "/",
    account: "/account",
    card: "/card",
    transfer: "/transfer",
    saving: "/saving",
    support: "/support",
    setting: "/setting",
    investment: "/investment",
  };

  // Auto navigate when query matches
  useEffect(() => {
    const key = query.toLowerCase().trim();
    if (searchRoutes[key]) {
      navigate(searchRoutes[key]);
      setQuery(""); // clear after navigation
    }
  }, [query, navigate]);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white shadow-md px-8 py-3 flex items-center justify-between">
      {/* Logo */}
      <Link 
        to="/" 
        className="text-2xl font-extrabold text-red-500 tracking-wide cursor-pointer hover:text-red-600 transition-colors"
      >
        SOLVA
      </Link>

      {/* Search Bar */}
      <div className="flex items-center bg-gray-100 rounded-full px-4 py-1 shadow-inner">
        <input 
          type="text" 
          placeholder="Search (Home, Account, Card...)" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-transparent outline-none px-2 text-gray-700 placeholder-gray-500 w-40 focus:w-60 transition-all duration-300"
        />
        <LiaSearchDollarSolid 
          size={28} 
          className="text-gray-600 cursor-pointer hover:text-red-500 transition-colors"
        />
      </div>

      {/* Icons */}
      <ul className="flex items-center space-x-6">
        <li>
          <RxAvatar 
            size={32} 
            className="text-gray-700 cursor-pointer hover:text-red-500 transition-colors"
          />
        </li>
        <li>
          <AiOutlineLogout 
            size={32} 
            className="text-gray-700 cursor-pointer hover:text-red-500 transition-colors"
          />
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
