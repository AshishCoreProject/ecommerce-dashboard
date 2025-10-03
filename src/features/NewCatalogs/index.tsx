import React from 'react';
import { Store, Plus, Info, Search, Filter, ArrowUpDown } from 'lucide-react';

const NewCatalogs = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Store size={20} />
        <h1 className="text-xl font-semibold text-gray-800">New catalog</h1>
      </div>

      {/* Main Form */}
      <div className="space-y-6">
        {/* Title & Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                placeholder="Enter catalog title"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-shrink-0">
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Markets */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-800">Markets</h2>
            <button className="flex items-center gap-1 text-gray-600 hover:text-gray-800 transition">
              <Plus size={16} />
              <span className="text-sm font-medium">Add a market</span>
            </button>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex items-center justify-center">
            <p className="text-gray-500 text-sm">No markets added yet. Click "Add a market" to get started.</p>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Pricing</h2>
          
          <div className="border-b border-gray-200 pb-4 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-medium text-gray-800">Set prices in</span>
              <button className="text-gray-500 hover:text-gray-700 transition">
                <Info size={16} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Store currency (INR ₹)</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Overall price adjustment</label>
              <div className="flex gap-2">
                <select className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Decrease</option>
                  <option>Increase</option>
                </select>
                <input
                  type="number"
                  value="-"
                  className="w-20 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50">0 %</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-700">Compare-at prices</span>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Dynamic</option>
              <option>Fixed</option>
            </select>
          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-800">Products</h2>
            <div className="flex gap-2">
              <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 transition">
                Export
              </button>
              <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 transition">
                Import
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                // checked={true}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700">Automatically include new products</span>
            </label>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium">
              Included
            </button>
            <button className="px-4 py-2 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
              Excluded
            </button>
            <button className="px-4 py-2 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
              All
            </button>
            <div className="ml-auto flex gap-2">
              <button className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
                <Search size={16} />
              </button>
              <button className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
                <Filter size={16} />
              </button>
              <button className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
                <ArrowUpDown size={16} />
              </button>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 text-center">
            <p className="text-gray-600 font-medium">No products included</p>
            <p className="text-gray-500 text-sm mt-1">Include products to sell them in the assigned markets.</p>
            <button className="bg-gray-00 text-gray-700 border-2 border-gray-700  px-4 py-2 rounded-md text-sm font-mediums transition">
              All Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewCatalogs;