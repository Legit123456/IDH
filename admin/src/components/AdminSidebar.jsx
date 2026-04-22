import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Briefcase, ClipboardList, GraduationCap, LogOut } from 'lucide-react';
import logo from '../assets/logo.png';

const AdminSidebar = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: 'Overview', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Manage Projects', path: '/projects', icon: <Briefcase size={20} /> },
    { name: 'Service Orders', path: '/orders', icon: <ClipboardList size={20} /> },
    { name: 'Manage Classes', path: '/classes', icon: <GraduationCap size={20} /> }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="w-64 bg-id-white border-r border-gray-100 flex flex-col min-h-screen sticky top-0 overflow-y-auto">
      <div className="p-6 pb-2 text-center flex flex-col items-center">
        <img src={logo} alt="IDH Logo" className="h-10 w-auto object-contain mx-auto" />
        <p className="text-xs font-bold text-accent-cyan uppercase tracking-widest mt-4 bg-accent-cyan/10 px-3 py-1 rounded-full">Command Center</p>
      </div>

      <nav className="flex-grow mt-6 px-4 space-y-2">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
              isActive(link.path)
                ? 'bg-primary-dark text-id-white shadow-md'
                : 'text-id-grey hover:bg-gray-50 hover:text-mid-teal'
            }`}
          >
            {link.icon}
            <span>{link.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100 mb-4">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-red-500 font-bold bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
