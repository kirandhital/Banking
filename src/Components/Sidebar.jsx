import React, { useState } from "react";
import {
  FaHome,
  FaUser,
  FaCreditCard,
  FaExchangeAlt,
  FaCog,
  FaBars,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/" },
    { name: "Account", icon: <FaUser />, path: "/account" },
    { name: "Cards", icon: <FaCreditCard />, path: "/cards" },
    { name: "Transfers", icon: <FaExchangeAlt />, path: "/transfer" },
    { name: "Settings", icon: <FaCog />, path: "/setting" },
  ];

  return (
    <div
      className={`relative flex flex-col transition-all duration-300 ease-in-out 
        ${collapsed ? "w-20" : "w-64"} 
        bg-gradient-to-b from-indigo-600 to-indigo-800 text-white min-h-screen shadow-xl`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-5 right-[-15px] bg-indigo-500 text-white p-2 rounded-full shadow-md hover:bg-indigo-400 transition"
      >
        <FaBars size={16} />
      </button>

      {/* Logo Section */}
      <div className="flex items-center justify-center gap-2 py-6 border-b border-indigo-500">
        <div className="bg-white text-indigo-700 font-bold text-lg rounded-full h-10 w-10 flex items-center justify-center shadow">
          KD
        </div>
        {!collapsed && (
          <h1 className="text-xl font-semibold tracking-wide">MyBank</h1>
        )}
      </div>

      {/* Menu Section */}
      <nav className="flex flex-col gap-2 mt-8 px-2">
        {menuItems.map((item, index) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-white/20 shadow-lg"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              <div className="text-lg">{item.icon}</div>
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto mb-6 px-4">
        <div
          className={`flex items-center gap-3 bg-white/10 p-3 rounded-xl hover:bg-white/20 cursor-pointer transition ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <img
            src="https://i.pravatar.cc/40"
            alt="User"
            className="w-8 h-8 rounded-full border-2 border-white/40"
          />
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold">Kiran Dhital</p>
              <p className="text-xs text-indigo-200">View Profile</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
