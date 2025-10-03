import React from 'react';
import { Store, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function Profile() {
    const {logout, user} = useAuth();
    // Get the first letter of the user's name (uppercase)
  const firstLetter = user?.name ? user.name.charAt(0) : "?";

  const handleLogoutClick = ()=> {
    logout();
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-md p-4 w-full max-w-md min-w-[280px]">
      {/* My Store */}
      <div className="flex items-center justify-between py-3 px-4 bg-gray-100 rounded-md mb-3">
        <div className="flex items-center space-x-3">
          <div className="bg-green-500 text-white rounded-md p-1.5 flex items-center justify-center">
            <span className="text-xs font-bold">MS</span>
          </div>
          <span className="font-medium text-gray-800">My Store</span>
        </div>
        <CheckIcon className="w-5 h-5 text-gray-500" />
      </div>

      {/* All stores */}
      <div className="flex items-center py-3 px-4 hover:bg-gray-50 rounded-md cursor-pointer transition-colors">
        <Store className="w-5 h-5 text-gray-500 mr-3" />
        <span className="text-gray-700">All stores</span>
      </div>

      {/* User info */}
      <div className="flex items-center py-3 px-4 mt-4 border-t border-gray-200">
        {user?.avatar ? (
          <img 
            src={user.avatar} 
            alt="User avatar" 
            className="w-10 h-10 rounded-full mr-3"
          />
        ) : (
          <div className="w-10 h-10 rounded-full mr-3 bg-gray-300 flex items-center justify-center text-gray-700 font-medium text-lg">
            {firstLetter}
          </div>
        )}
        <div>
          <div className="font-medium text-gray-800">{user.name}</div>
          <div className="text-sm text-gray-500">{user.email}</div>
        </div>
      </div>

      {/* Logout */}
      <div onClick={handleLogoutClick} className="flex items-center py-3 px-4 hover:bg-gray-50 rounded-md cursor-pointer transition-colors mt-2">
        <LogOut className="w-5 h-5 text-gray-500 mr-3" />
        <span className="text-gray-700">Log out</span>
      </div>
    </div>
  );
}

// Custom Check Icon component
const CheckIcon = ({ className }: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);
