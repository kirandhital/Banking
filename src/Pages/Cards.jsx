import React, { useState } from "react";
import {
  FaCreditCard,
  FaPlusCircle,
  FaEye,
  FaLock,
  FaWallet,
  FaChartPie,
  FaShieldAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import Sidebar from "../Components/Sidebar"; // ← make sure this component exists

const Cards = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const cards = [
    {
      id: 1,
      type: "Visa Platinum",
      number: "•••• •••• •••• 5678",
      holder: "ALEXANDER SMITH",
      balance: 5400.25,
      expiry: "12/26",
      color: "from-indigo-600 via-indigo-700 to-purple-800",
      spentPercent: 68,
    },
    {
      id: 2,
      type: "Mastercard World Elite",
      number: "•••• •••• •••• 1234",
      holder: "ALEXANDER SMITH",
      balance: 2890.5,
      expiry: "08/25",
      color: "from-rose-600 via-pink-600 to-red-700",
      spentPercent: 41,
    },
    {
      id: 3,
      type: "Amex Gold",
      number: "•••• ••••• ••••• 4455",
      holder: "ALEXANDER SMITH",
      balance: 4100.0,
      expiry: "04/27",
      color: "from-cyan-600 via-blue-600 to-indigo-700",
      spentPercent: 19,
    },
  ];

  const totalBalance = cards.reduce((sum, c) => sum + c.balance, 0).toFixed(2);
  const totalCards = cards.length;
  const monthlySpend = 1250.0;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/40 dark:from-gray-950 dark:to-indigo-950/30 text-gray-900 dark:text-gray-100 transition-colors">
      {/* ─── Sidebar Area ──────────────────────────────────────── */}
      <div className="relative z-30">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Toggle button – stays visible */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`
            absolute top-5 ${collapsed ? "-right-5" : "-right-4"} z-50
            bg-gradient-to-br from-indigo-600 to-purple-700 text-white
            p-3 rounded-full shadow-xl hover:shadow-2xl hover:scale-110
            active:scale-95 transition-all duration-300
          `}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <FaBars size={20} /> : <FaTimes size={20} />}
        </button>
      </div>

      {/* ─── Main Content ──────────────────────────────────────── */}
      <main
        className={`
          flex-1 min-h-screen p-5 sm:p-8 transition-all duration-500 ease-in-out
          ${collapsed ? "md:ml-20" : "md:ml-72 lg:ml-80"}
        `}
      >
        <div className="max-w-7xl mx-auto space-y-10 md:space-y-14">
          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                My Cards
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Manage • Monitor • Protect
              </p>
            </div>

            <button
              className="
                flex items-center gap-2.5 px-6 py-3.5
                bg-gradient-to-r from-indigo-600 to-purple-700
                hover:from-indigo-500 hover:to-purple-600
                text-white font-medium rounded-2xl shadow-lg
                hover:shadow-xl hover:-translate-y-0.5 active:scale-95
                transition-all duration-300
              "
            >
              <FaPlusCircle size={18} />
              Add Card
            </button>
          </header>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard
              icon={<FaWallet size={28} />}
              title="Total Balance"
              value={`$${totalBalance}`}
              subtitle="All accounts"
              color="indigo"
            />
            <StatCard
              icon={<FaCreditCard size={28} />}
              title="Active Cards"
              value={totalCards.toString()}
              subtitle="Physical & virtual"
              color="purple"
            />
            <StatCard
              icon={<FaChartPie size={28} />}
              title="This Month"
              value={`$${monthlySpend.toFixed(2)}`}
              subtitle="Spending"
              color="pink"
            />
          </div>

          {/* Cards Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 lg:gap-9">
            {cards.map((card) => (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`
                  group relative h-64 rounded-3xl overflow-hidden
                  shadow-2xl hover:shadow-3xl transition-all duration-500
                  transform hover:-translate-y-2 cursor-pointer
                  perspective-1000
                `}
              >
                {/* Card front with flip effect */}
                <div
                  className={`
                    absolute inset-0 rounded-3xl bg-gradient-to-br ${card.color}
                    p-7 flex flex-col justify-between
                    transform transition-transform duration-700
                    ${hoveredCard === card.id ? "rotateY-180 opacity-0" : "rotateY-0"}
                    backface-hidden
                  `}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-semibold tracking-wide">
                      {card.type}
                    </h3>
                    <FaCreditCard size={36} className="opacity-90" />
                  </div>

                  <div className="space-y-6">
                    <p className="text-2xl sm:text-3xl font-mono tracking-widest select-none">
                      {card.number}
                    </p>

                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-sm opacity-80">Balance</p>
                        <p className="text-2xl font-bold">
                          ${card.balance.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm opacity-80">Valid Thru</p>
                        <p className="text-xl font-semibold">{card.expiry}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-sm opacity-90">
                    <span>{card.holder}</span>
                    <div className="flex gap-3">
                      <button className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition">
                        <FaEye size={16} />
                      </button>
                      <button className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition">
                        <FaLock size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card back (revealed on hover) */}
                <div
                  className={`
                    absolute inset-0 rounded-3xl bg-gradient-to-br ${card.color} p-7
                    flex flex-col justify-center items-center text-center
                    transform transition-transform duration-700
                    ${hoveredCard === card.id ? "rotateY-0" : "rotateY-180 opacity-0"}
                    backface-hidden
                  `}
                >
                  <FaShieldAlt size={64} className="mb-6 opacity-90" />
                  <h4 className="text-2xl font-bold mb-3">Card Health</h4>
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="white"
                        strokeWidth="12"
                        fill="none"
                        strokeOpacity="0.15"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="white"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray="351.86"
                        strokeDashoffset={351.86 * (1 - card.spentPercent / 100)}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold">{card.spentPercent}%</span>
                      <span className="text-sm opacity-80">Used</span>
                    </div>
                  </div>
                  <p className="mt-6 text-sm opacity-90">
                    Next payment due in 8 days
                  </p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
};

function StatCard({ icon, title, value, subtitle, color }) {
  const colors = {
    indigo: "from-indigo-500/20 to-indigo-600/10 border-indigo-200/60",
    purple: "from-purple-500/20 to-purple-600/10 border-purple-200/60",
    pink: "from-pink-500/20 to-rose-600/10 border-rose-200/60",
  };

  return (
    <div
      className={`
        glass p-6 rounded-2xl border backdrop-blur-xl
        ${colors[color]}
        hover:shadow-xl hover:scale-[1.02] transition-all duration-300
      `}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colors[color].split(" ")[0]}`}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
          {title}
        </h3>
      </div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
    </div>
  );
}

export default Cards;