import React from 'react';
import { FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DraftOrder = () => {
  const navigate = useNavigate()
  const handleRoute = ()=> navigate("new")
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h1" />
          </svg>
          <h1 className="text-xl font-semibold text-gray-900">Drafts</h1>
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
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img 
                        src="https://placehold.co/64x64/EF4444/FFFFFF?text=T" 
                        alt="T-shirt" 
                        className="w-8 h-8"
                      />
                    </div>
                    <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                    <div className="absolute bottom-2 left-1 w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="absolute bottom-2 right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-10 bg-teal-500 rounded-b-lg"></div>
              </div>
            </div>

            {/* Text Content */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Manually create orders and invoices</h2>
            <p className="text-gray-600 mb-6 max-w-md">
              Use draft orders to take orders over the phone, email invoices to customers, and collect payments.
            </p>

            {/* Button */}
            <button onClick={handleRoute} className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200 shadow-sm">
              Create draft order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DraftOrder;