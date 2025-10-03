import React from 'react';
import { Store } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Catalogs = () => {
    const navigate = useNavigate()
   const handleRoute = ()=> navigate("new") 
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Store size={20} />
          <h1 className="text-xl font-semibold text-gray-800">Catalogs</h1>
        </div>
        <div className="flex gap-3">
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 transition">
            Export
          </button>
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 transition">
            Import
          </button>
          <button onClick={handleRoute} className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition">
            Create catalog
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        {/* Icon SVG */}
        <div className="relative w-40 h-40 mx-auto mb-8">
          <div className="absolute inset-0 bg-gray-100 rounded-full opacity-50"></div>
          <svg viewBox="0 0 200 200" className="w-full h-full relative z-10">
            {/* Main card */}
            <rect x="50" y="50" width="100" height="140" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="2" />

            {/* Top row */}
            <circle cx="65" cy="70" r="6" fill="#10b981" />
            <rect x="80" y="65" width="60" height="10" rx="4" fill="#d1d5db" />
            <rect x="80" y="80" width="60" height="10" rx="4" fill="#d1d5db" />
            <rect x="135" y="70" width="15" height="15" rx="3" fill="#10b981" />
            <rect x="135" y="70" width="15" height="15" rx="3" fill="#10b981" />

            {/* Middle row */}
            <circle cx="65" cy="110" r="6" fill="#d1d5db" />
            <rect x="80" y="105" width="60" height="10" rx="4" fill="#d1d5db" />
            <rect x="80" y="120" width="60" height="10" rx="4" fill="#d1d5db" />
            <rect x="135" y="110" width="15" height="15" rx="3" fill="#d1d5db" />

            {/* Bottom row */}
            <circle cx="65" cy="150" r="6" fill="#d1d5db" />
            <rect x="80" y="145" width="60" height="10" rx="4" fill="#d1d5db" />
            <rect x="80" y="160" width="60" height="10" rx="4" fill="#d1d5db" />
            <rect x="135" y="150" width="15" height="15" rx="3" fill="#d1d5db" />
          </svg>
        </div>

        {/* Text Content */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Personalize buying with catalogs</h2>
        <p className="text-gray-600 mb-6 max-w-lg mx-auto">
          Create custom product and pricing offerings for your customers with catalogs.
        </p>

        <button onClick={handleRoute} className="bg-gray-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800">
          Create catalog
        </button>
      </div>

      {/* Footer Link */}
      <div className="mt-6 text-center text-gray-600 text-sm">
        Learn more about{' '}
        <a href="#" className="text-blue-600 hover:underline">
          catalogs
        </a>
      </div>
    </div>
  );
};

export default Catalogs;