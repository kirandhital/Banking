import React from "react";
import { FaUserCircle, FaCreditCard, FaExchangeAlt, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";

import Sidebar from "../Components/Sidebar";

const Account = () => {
  return (
  

      <div className="flex flex-1">
        {/* Sidebar on left */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 bg-gradient-to-r from-indigo-50 via-white to-indigo-100 p-6 flex items-center justify-center">
          <div className="bg-white shadow-2xl rounded-3xl w-full max-w-4xl p-10">
            {/* Profile Section */}
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <FaUserCircle className="text-indigo-400 text-8xl mb-3 drop-shadow-md" />
                <span className="absolute bottom-3 right-3 h-4 w-4 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Kiran Dhital</h2>
              <p className="text-gray-500">kiran@example.com</p>
              <p className="text-xs text-gray-400">Member since Jan 2023</p>
            </div>

            {/* Account Details */}
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-gray-700 mb-6">Account Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl shadow-sm bg-gradient-to-r from-indigo-50 to-indigo-100 hover:shadow-md transition">
                  <p className="text-sm text-gray-500">Account Number</p>
                  <p className="text-lg font-semibold">1234 5678 9012</p>
                </div>
                <div className="p-5 rounded-2xl shadow-sm bg-gradient-to-r from-green-50 to-green-100 hover:shadow-md transition">
                  <p className="text-sm text-gray-500">Balance</p>
                  <p className="text-lg font-semibold text-green-700">$8,450.75</p>
                </div>
                <div className="p-5 rounded-2xl shadow-sm bg-gradient-to-r from-blue-50 to-blue-100 hover:shadow-md transition">
                  <p className="text-sm text-gray-500">Card Type</p>
                  <p className="text-lg font-semibold">Visa Platinum</p>
                </div>
                <div className="p-5 rounded-2xl shadow-sm bg-gradient-to-r from-purple-50 to-purple-100 hover:shadow-md transition">
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="text-lg font-semibold text-green-600">Active</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-gray-700 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <Link
                  to="/cards"
                  className="flex flex-col items-center p-6 bg-gradient-to-b from-indigo-100 to-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  <FaCreditCard className="text-3xl text-indigo-500 mb-2" />
                  <span className="text-sm font-medium">My Cards</span>
                </Link>

                <Link
                  to="/transfor"
                  className="flex flex-col items-center p-6 bg-gradient-to-b from-green-100 to-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  <FaExchangeAlt className="text-3xl text-green-500 mb-2" />
                  <span className="text-sm font-medium">Transfers</span>
                </Link>

                <Link
                  to="/setting"
                  className="flex flex-col items-center p-6 bg-gradient-to-b from-gray-100 to-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  <FaCog className="text-3xl text-gray-600 mb-2" />
                  <span className="text-sm font-medium">Settings</span>
                </Link>

                <Link
                  to="/account"
                  className="flex flex-col items-center p-6 bg-gradient-to-b from-purple-100 to-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  <FaUserCircle className="text-3xl text-purple-500 mb-2" />
                  <span className="text-sm font-medium">Profile</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
   
  );
};

export default Account;
