import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-[#181824] border-b border-gray-800 text-white py-3 px-6 md:px-12 flex items-center justify-between">
      {/* Логотип */}
      <Link to="/" className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
          N
        </div>
        <span className="text-lg font-bold tracking-wide">Nexus</span>
      </Link>

      {/* Навигация */}
      <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-white" : "text-gray-400 hover:text-white transition-colors"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-white" : "text-gray-400 hover:text-white transition-colors"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-white" : "text-gray-400 hover:text-white transition-colors"
          }
        >
          Contact
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "text-white" : "text-gray-400 hover:text-white transition-colors"
          }
        >
          Settings
        </NavLink>
      </nav>

      {/* Кнопки действий */}
      <div className="flex items-center space-x-6 text-sm">
        <button className="text-gray-300 hover:text-white transition-colors font-medium">
          Sign in
        </button>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
          Get Started
        </button>
      </div>
    </header>
  );
};

export default Header;