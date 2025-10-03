import React from 'react';
import { Box, Calendar, ArrowDown, ArrowUp, RefreshCw } from 'lucide-react';

const Orders = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <h1 className="text-xl font-semibold text-gray-900">Orders</h1>
          </div>
          
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors duration-200 flex items-center gap-2">
            More actions
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Stats Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-6">
            <div className="p-4 border-r border-gray-200">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Today</span>
              </div>
            </div>
            
            <div className="p-4 border-r border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">0</div>
                <div className="text-xs text-gray-500 mt-1">Orders</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowDown className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-gray-500 ml-1">—</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-r border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">0</div>
                <div className="text-xs text-gray-500 mt-1">Items ordered</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowDown className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-gray-500 ml-1">—</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-r border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">₹0</div>
                <div className="text-xs text-gray-500 mt-1">Returns</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowDown className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-gray-500 ml-1">—</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-r border-gray-200">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">0</div>
                <div className="text-xs text-gray-500 mt-1">Orders fulfilled</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowDown className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-gray-500 ml-1">—</span>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">0</div>
                <div className="text-xs text-gray-500 mt-1">Orders delivered</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowDown className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-gray-500 ml-1">—</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Icon */}
            <div className="w-32 h-32 relative mb-8">
              <div className="absolute inset-0 bg-gray-100 rounded-full"></div>
              <div className="relative w-24 h-24">
                <div className="w-24 h-24 bg-white rounded-lg shadow-sm flex items-center justify-center">
                  <div className="w-16 h-16 relative">
                    <img 
                      src="https://placehold.co/64x64/6B7280/FFFFFF?text=Order" 
                      alt="Order" 
                      className="w-16 h-16"
                    />
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-24 h-10 bg-teal-500 rounded-lg"></div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your orders will show here</h2>
            <p className="text-gray-600 mb-6 max-w-md">
              To get orders and accept payments from customers, you need to select a plan. You'll only be charged for your plan after your free trial ends.
            </p>

            {/* Button */}
            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200 shadow-sm">
              Select plan
            </button>
          </div>
        </div>

        {/* Learn more link */}
        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>Learn more about <a href="#" className="text-blue-600 hover:text-blue-800 underline">orders</a></p>
        </div>
      </div>
    </div>
  );
};

export default Orders;