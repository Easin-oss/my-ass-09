import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  // Safe destructuring in case Context is undefined
  const { user, logout } = useAuth() || {}; 
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      if (logout) await logout();
      toast.success('Logged out successfully!');
      navigate('/');
      setIsMenuOpen(false);
    } catch (error) {
      toast.error('Failed to log out');
      console.error(error);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🐾</span>
            </div>
            <div>
              <span className="text-xl font-bold text-gray-800">WarmPaws</span>
              <p className="text-xs text-gray-500">Winter Pet Care</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`${isActive('/') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'} hover:text-blue-600 transition-colors duration-200 font-medium py-2`}
            >
              Home
            </Link>
            <Link 
              to="/services" 
              className={`${isActive('/services') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'} hover:text-blue-600 transition-colors duration-200 font-medium py-2`}
            >
              Services
            </Link>
            {user && (
              <Link 
                to="/profile" 
                className={`${isActive('/profile') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'} hover:text-blue-600 transition-colors duration-200 font-medium py-2`}
              >
                My Profile
              </Link>
            )}
          </div>

          {/* Auth Section - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="relative group">
                  <div className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-100">
                    <img 
                      src={user.photoURL || '/default-avatar.png'} 
                      alt={user.displayName || 'User'} 
                      className="w-8 h-8 rounded-full border-2 border-blue-500"
                    />
                    <span className="text-gray-700 font-medium">{user.displayName || 'User'}</span>
                  </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200 font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className={`${isActive('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'} px-4 py-2 rounded-lg font-medium`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/services" 
                className={`${isActive('/services') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'} px-4 py-2 rounded-lg font-medium`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              {user && (
                <Link 
                  to="/profile" 
                  className={`${isActive('/profile') ? 'text-blue-600 bg-blue-50' : 'text-gray-600'} px-4 py-2 rounded-lg font-medium`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Profile
                </Link>
              )}
              
              <div className="border-t border-gray-200 pt-4">
                {user ? (
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-center space-x-3 px-4 py-2">
                      <img 
                        src={user.photoURL || '/default-avatar.png'} 
                        alt={user.displayName || 'User'} 
                        className="w-8 h-8 rounded-full border-2 border-blue-500"
                      />
                      <span className="text-gray-700 font-medium">{user.displayName || 'User'}</span>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="text-red-500 text-left px-4 py-2 rounded-lg hover:bg-red-50 font-medium"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3 px-4">
                    <Link 
                      to="/login" 
                      className="text-center text-gray-600 hover:text-blue-600 px-4 py-2 rounded-lg border border-gray-300 hover:border-blue-500 transition-colors duration-200 font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link 
                      to="/register" 
                      className="text-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;