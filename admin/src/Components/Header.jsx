import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ user, onMenuClick }) => {
  const displayName = user?.name || user?.email || 'Admin';
  const displayRole = user?.role || 'Administrator';

  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          aria-label="Toggle Menu"
        >
          ☰
        </button>
        <h2 className="text-lg font-semibold text-gray-800">
          Task Management System — Admin
        </h2>
      </div>

      <Link
        to="/profile"
        className="flex items-center gap-3 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition"
      >
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-gray-800">{displayName}</p>
          <p className="text-xs text-gray-500">{displayRole}</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
          {displayName.charAt(0).toUpperCase()}
        </div>
      </Link>
    </header>
  );
};

export default Header;