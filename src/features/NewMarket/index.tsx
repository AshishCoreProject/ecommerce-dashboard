 import React from 'react';
import { Globe, Plus, Settings, Users, Store, CircleDollarSign, Proportions, Box } from 'lucide-react';

const NewMarket = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Globe size={20} />
        <h1 className="text-xl font-semibold text-gray-800">New market</h1>
        <span className="inline-block px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
          Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Name & Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Enter market name"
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

          {/* Includes Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-800">Includes</h2>
              <button className="flex items-center gap-1 text-gray-600 hover:text-gray-800 transition">
                <Plus size={16} />
                <span className="text-sm font-medium">Add condition</span>
              </button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex items-center justify-center">
              <p className="text-gray-500 text-sm">Add conditions to define who is included in this market</p>
            </div>
          </div>

          {/* Customized Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-3">Customized</h2>
            <p className="text-gray-600 mb-4">Create unique configurations for customers in this market</p>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-gray-500 text-sm">No customizations yet. Click on any inherited setting below to customize it.</p>
            </div>
          </div>

          {/* Inherited Settings */}
          <div className="space-y-3">
            {/* Currency */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CircleDollarSign  size={18} className="text-gray-600" />
                <span className="font-medium text-gray-800">Currency</span>
              </div>
              <div className="flex items-center gap-2">
                <Box size={16} className="text-gray-400" />
                <span className="text-gray-600">Indian Rupee (INR ₹)</span>
                <button className="p-1 text-gray-400 hover:text-gray-600 transition">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Catalogs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Store size={18} className="text-gray-600" />
                <span className="font-medium text-gray-800">Catalogs</span>
              </div>
              <div className="flex items-center gap-2">
                <Box size={16} className="text-gray-400" />
                <span className="text-gray-600">All products</span>
                <button className="p-1 text-gray-400 hover:text-gray-600 transition">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Domain / language */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Proportions size={18} className="text-gray-600" />
                <span className="font-medium text-gray-800">Domain / language</span>
              </div>
              <div className="flex items-center gap-2">
                <Box size={16} className="text-gray-400" />
                <span className="text-gray-600">agkva1-qn.myshopify.com • English</span>
                <button className="p-1 text-gray-400 hover:text-gray-600 transition">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Online Store */}
            <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users size={18} className="text-gray-600" />
                <span className="font-medium text-gray-800">Online Store</span>
              </div>
              <div className="flex items-center gap-2">
                <Box size={16} className="text-gray-400" />
                <span className="text-gray-600">Horizon</span>
                <button className="p-1 text-gray-400 hover:text-gray-600 transition">
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="relative h-40 w-full bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gray-100 opacity-50"></div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" className="w-32 h-16 text-gray-400">
                <circle cx="20" cy="50" r="5" fill="#9ca3af" />
                <line x1="25" y1="50" x2="100" y2="50" stroke="#9ca3af" strokeWidth="4" />
                <rect x="100" y="40" width="50" height="20" rx="5" fill="#9ca3af" />
              </svg>
            </div>
            <div className="mt-3 flex items-center gap-1 text-gray-600 text-sm">
              <Settings size={14} />
              <span>Save to show market hierarchy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewMarket;