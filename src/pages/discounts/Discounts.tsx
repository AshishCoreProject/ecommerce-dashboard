import React, { useState } from 'react';
import { Settings } from 'lucide-react';
import SelectDiscountType from '../../features/CreateDiscount/SelectDiscountType';

const Discounts = () => {
  const [isModalOpen , setIsModalOpen] = useState(false)
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Settings size={20} />
          <h1 className="text-xl font-semibold text-gray-800">Discounts</h1>
        </div>
        <div className="flex gap-3">
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 transition flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Export
          </button>
          <button onClick={()=> setIsModalOpen(true)} className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition">
            Create discount
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        {/* Icon SVG */}
        <div className="w-40 h-40 mx-auto mb-8 relative">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Background circle */}
            <circle cx="100" cy="100" r="80" fill="#f3f4f6" opacity="0.5" />
            
            {/* Coupon */}
            <rect x="50" y="50" width="100" height="50" rx="8" fill="#eab308" stroke="#d97706" strokeWidth="2" />
            <text x="80" y="75" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">%</text>
            <line x1="130" y1="55" x2="130" y2="95" stroke="white" strokeWidth="2" strokeDasharray="4,4" />
            
            {/* Scissors */}
            <g transform="translate(100,100)">
              {/* Left blade */}
              <polygon points="0,-40 15,-30 15,-10 0,0 -15,-10 -15,-30" fill="#6b7280" />
              <polygon points="0,-40 15,-30 15,-10 0,0 -15,-10 -15,-30" fill="#6b7280" />
              
              {/* Right blade */}
              <polygon points="0,-40 -15,-30 -15,-10 0,0 15,-10 15,-30" fill="#6b7280" />
              
              {/* Handle */}
              <ellipse cx="10" cy="15" rx="15" ry="20" fill="#10b981" />
              <ellipse cx="-10" cy="15" rx="15" ry="20" fill="#10b981" />
              
              {/* Pivot */}
              <circle cx="0" cy="0" r="4" fill="#6b7280" />
              
              {/* Blade tips */}
              <polygon points="0,-40 15,-30 15,-10 0,0" fill="#6b7280" />
              <polygon points="0,-40 -15,-30 -15,-10 0,0" fill="#6b7280" />
            </g>
          </svg>
        </div>

        {/* Text Content */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Manage discounts and promotions
        </h2>
        <p className="text-gray-600 mb-6 max-w-lg mx-auto">
          Add discount codes and automatic discounts that apply at checkout. 
          You can also use discounts with{' '}
          <a href="#" className="text-blue-600 hover:underline">
            compare at prices
          </a>.
        </p>

        {/* Button */}
        <button onClick={()=> setIsModalOpen(true)} className="bg-gray-800 text-white px-6 py-3 rounded-lg text-base font-medium hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800">
          Create discount
        </button>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center text-gray-600 text-sm">
        Learn more about{' '}
        <a href="#" className="text-blue-600 hover:underline">
          discounts
        </a>
      </div>

      {/* Modal */}
      {isModalOpen && (
          <SelectDiscountType setIsModalOpen={setIsModalOpen} isModalOpen={isModalOpen}/>
      )}
    </div>
  );
};

export default Discounts;
