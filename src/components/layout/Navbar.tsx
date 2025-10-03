import React, { useState } from 'react';
import { Bell, User, Settings, Search } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Profile from '../ui/Profile';

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const handleClickProfile = ()=> {
    setIsProfileOpen(!isProfileOpen);
  }
  return (
    <header className="bg-gray-900 text-white h-14 flex items-center justify-between px-6 shadow-lg">
      {/* Left Section - Logo and Search */}
      <div className="flex items-center space-x-4 flex-1">
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products, customers, orders..."
            className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      {/* Right Section - User and Notifications */}
      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        
          <div className="relative">
            <div onClick={handleClickProfile} className='flex items-center space-x-2 cursor-pointer'>
              <div className="w-8 h-8 bg-green-500 rounded-sm flex items-center justify-center">
                <span className="text-sm font-bold">MS</span>
              </div>
              <span
                className="text-sm font-medium hidden md:inline "
                >
                My Store
              </span>
            </div>

            {isProfileOpen && (
              <div className="absolute top-full mt-4 right-0 z-50">
                <Profile />
              </div>
            )}
          </div>

      </div>
    </header>
  );
};

export default Navbar;