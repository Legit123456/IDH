import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Academy', path: '/academy' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-id-white shadow-sm border-b border-gray-100"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src={logo} 
              alt="IDH Logo" 
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  location.pathname === link.path 
                    ? "text-primary-dark border-b-2 border-accent-cyan" 
                    : "text-id-grey hover:text-accent-cyan"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:flex items-center">
            {isAuthenticated ? (
              user?.role === 'admin' ? (
                <Link to="/admin" className="px-5 py-2.5 bg-primary-dark text-id-white text-sm font-bold rounded-lg shadow hover:bg-mid-teal transition-all">
                  Dashboard
                </Link>
              ) : (
                <div className="px-5 py-2.5 border border-id-grey text-id-grey text-sm font-bold rounded-lg truncate max-w-[150px]">
                  {user?.fullName}
                </div>
              )
            ) : (
              <Link to="/login" className="px-5 py-2.5 bg-accent-cyan text-id-white text-sm font-bold rounded-lg shadow hover:bg-mid-teal transition-all">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-primary-dark focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-id-white border-t border-gray-100 px-4 py-4 space-y-4"
        >
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-base font-semibold text-id-grey hover:text-accent-cyan"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100">
            {isAuthenticated ? (
              user?.role === 'admin' ? (
                <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-5 py-3 bg-primary-dark text-id-white font-bold rounded-lg">
                  Dashboard
                </Link>
              ) : (
                <div className="block w-full text-center px-5 py-3 border border-id-grey text-id-grey font-bold rounded-lg">
                  {user?.fullName}
                </div>
              )
            ) : (
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-5 py-3 bg-accent-cyan text-id-white font-bold rounded-lg">
                Login
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
