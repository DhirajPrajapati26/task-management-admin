import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import api from '../Api/axios';

const Sidebar = ({ isOpen, onClose, onLogout }) => {
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Tasks', path: '/tasks' },
    { name: 'Create Task', path: '/create-task' },
    { name: 'Users', path: '/users' },
    { name: 'Profile', path: '/profile' },
  ];

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      onLogout();
      navigate('/login');
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col transform transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
          <span className="text-xl font-bold tracking-wide text-blue-400">
            TaskAdmin
          </span>
          <button onClick={onClose} className="md:hidden text-slate-400">
            ✕
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm font-medium text-red-400 hover:bg-slate-800 rounded-lg transition text-left"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;