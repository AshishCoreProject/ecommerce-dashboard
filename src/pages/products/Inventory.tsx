import React from 'react';
import { Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Inventory = () => {
  const navigate = useNavigate();
  const handleRoute = () => navigate('/products')
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h1" />
          </svg>
          <h1 className="text-xl font-semibold text-gray-900">Inventory</h1>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Icon */}
            <div className="w-32 h-32 relative mb-8">
              <div className="absolute inset-0 bg-gray-100 rounded-full"></div>
              <div className="relative w-24 h-24">
                <div className="w-24 h-24 bg-white rounded-lg shadow-sm flex items-center justify-center">
                  <div className="w-16 h-16 relative">
                    <img 
                      src="https://placehold.co/64x64/8B5CF6/FFFFFF?text=Backpack" 
                      alt="Backpack" 
                      className="w-16 h-16"
                    />
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-24 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="mx-2 text-sm font-medium text-gray-700">17</span>
                    <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Keep track of your inventory</h2>
            <p className="text-gray-600 mb-6 max-w-md">
              When you enable inventory tracking on your products, you can view and adjust their inventory counts here.
            </p>

            {/* Button */}
            <button onClick={handleRoute} className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200 shadow-sm">
              Go to products
            </button>
          </div>
        </div>

        {/* Learn more link */}
        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>Learn more about <a href="#" className="text-blue-600 hover:text-blue-800 underline">managing inventory</a></p>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
