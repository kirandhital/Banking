import React from "react";
import { Link } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import Add from "../assets/add.jpg";
import { Line, Pie } from "react-chartjs-2";
import Blance from "../data/Blance.json";
import { FaApple, FaFacebook } from "react-icons/fa";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const iconMap = {
  Apple: <FaApple size={28} color="#000" />,
  Facebook: <FaFacebook size={28} color="#1877F2" />,
};

const Home = () => {
  // Line Chart Data
  const lineData = {
    labels: Blance.map((item) => item.lable),
    datasets: [
      {
        label: "Balance",
        data: Blance.map((i) => parseFloat(i.amount.replace("$", ""))),
        borderColor: "#6366F1",
        backgroundColor: "rgba(99, 102, 241, 0.2)",
        tension: 0.3,
        fill: true,
      },
      {
        label: "Income",
        data: Blance.map((i) => parseFloat(i.Income.replace("$", ""))),
        borderColor: "#22C55E",
        backgroundColor: "rgba(34, 197, 94, 0.2)",
        tension: 0.3,
        fill: true,
      },
      {
        label: "Savings",
        data: Blance.map((i) => parseFloat(i.Savings?.replace("$", "") || 0)),
        borderColor: "#F59E0B",
        backgroundColor: "rgba(245, 158, 11, 0.2)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: false },
    },
  };

  // Pie Chart
  const investments = Blance.flatMap((i) => i.Investments || []);
  const pieData = {
    labels: investments.map((inv) => inv.name),
    datasets: [
      {
        label: "Investment Value",
        data: investments.map((inv) => parseFloat(inv.amount.replace("$", ""))),
        backgroundColor: ["#000000", "#1877F2", "#10B981", "#F59E0B", "#EF4444"],
        borderWidth: 2,
      },
    ],
  };

  return (
    
      <div className="flex flex-1">
        <Sidebar />

        {/* MAIN CONTENT */}
        <main className="flex-1 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 p-8 md:p-12 overflow-y-auto">
          
          {/* Summary Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="glass-card p-6 text-center">
              <h3 className="text-sm text-gray-500">Total Balance</h3>
              <p className="text-3xl font-bold text-indigo-600">$8,450</p>
            </div>
            <div className="glass-card p-6 text-center">
              <h3 className="text-sm text-gray-500">Income</h3>
              <p className="text-3xl font-bold text-green-500">$2,500</p>
            </div>
            <div className="glass-card p-6 text-center">
              <h3 className="text-sm text-gray-500">Savings</h3>
              <p className="text-3xl font-bold text-amber-500">$1,250</p>
            </div>
            <div className="glass-card p-6 text-center">
              <h3 className="text-sm text-gray-500">Investments</h3>
              <p className="text-3xl font-bold text-purple-600">$900</p>
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl mb-10">
            <img
              src={Add}
              alt="banner"
              className="w-full h-64 object-cover opacity-90 hover:opacity-100 transition duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/40 to-purple-600/30 backdrop-blur-sm flex items-center justify-center">
              <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">
                Welcome Back, <span className="text-yellow-300">Kiran!</span>
              </h1>
            </div>
          </div>

          {/* Line Chart Section */}
          <div className="bg-white shadow-lg rounded-3xl p-6 border border-gray-100 mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700 text-center">
              📊 Balance Overview
            </h2>
            <Line data={lineData} options={lineOptions} />
          </div>

          {/* Investment Pie Chart Section */}
          <div className="bg-white shadow-lg rounded-3xl p-6 border border-gray-100">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700 text-center">
              💹 Investment Distribution
            </h2>
            <div className="max-w-lg mx-auto">
              <Pie data={pieData} />
            </div>

            {/* Investment Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-10">
              {investments.map((inv, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-indigo-50 to-white border border-gray-200 shadow-sm rounded-2xl p-5 flex flex-col items-center hover:shadow-md transition"
                >
                  <div className="mb-2">
                    {iconMap[inv.name] || (
                      <span className="text-gray-400 text-2xl">💼</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-700">{inv.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Value:{" "}
                    <span className="font-bold text-purple-500">
                      {inv.amount}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
  
  );
};

export default Home;
