import React from 'react';
import { ShoppingCart, X } from 'lucide-react';

const AbandonedCheckouts = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10a2 2 0 002-2V5.4M7 13L5.4 7M7 13l-2.293-2.293c-.63.63-.184 1.58.707 1.58H17m0 0a2 2 0 002 2v2.6M17 13l2.293-2.293c.63.63.184 1.58-.707 1.58H7" />
          </svg>
          <h1 className="text-xl font-semibold text-gray-900">Abandoned checkouts</h1>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Abandoned checkouts will show here</h2>
              <p className="text-gray-600">
                See when customers put an item in their cart but don't check out. You can also email customers a link to their cart.
              </p>
            </div>
            
            {/* Cart Icon with X */}
            <div className="flex-shrink-0">
              <div className="relative">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ShoppingCart className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="absolute top-0 right-0 w-8 h-8 bg-red-200 rounded-full flex items-center justify-center">
                      <X className="w-4 h-4 text-red-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learn more link */}
        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>Learn more about <a href="#" className="text-blue-600 hover:text-blue-800 underline">abandoned checkouts</a></p>
        </div>
      </div>
    </div>
  );
};

export default AbandonedCheckouts;