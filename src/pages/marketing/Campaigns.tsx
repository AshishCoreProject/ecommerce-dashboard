import React from 'react';
import { Folder, Plus, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Campaigns = () => {
    const navigate = useNavigate();
    const handleRoute = () => navigate("new")
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Folder className="w-5 h-5 text-gray-500 mr-2" />
            <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
          </div>
          
          <button onClick={handleRoute}  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Create campaign
          </button>
        </div>

        {/* Unassigned Activity Badge */}
        <div className="mb-6">
          <span className="inline-flex items-center px-3 py-1 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-700">
            <Info className="w-4 h-4 mr-1" />
            1 unassigned activity
          </span>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tab Navigation */}
          <div className="flex items-center border-b border-gray-200 px-6 py-3">
            <button className="px-4 py-2 text-sm font-medium text-gray-500 bg-gray-100 rounded-lg">
              All
            </button>
            <button className="ml-2 px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
              Active
            </button>
            <button className="ml-2 px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
              Completed
            </button>
            <button className="ml-2 px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
              Drafts
            </button>
            <button className="ml-auto p-2 text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>
          </div>

          {/* Content Area */}
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex-1">
                <h2 className="text-lg font-medium text-gray-900 mb-2">Centralize your campaign tracking</h2>
                <p className="text-gray-600 mb-6">
                  Create campaigns to evaluate how marketing initiatives drive business goals. Capture online and offline touchpoints, add campaign activities from multiple marketing channels, and monitor results.
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <button onClick={handleRoute} className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Create campaign
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    Learn more
                  </button>
                </div>
              </div>

              <div className="mt-6 md:mt-0">
                <img 
                  src="https://placehold.co/300x200/3B82F6/FFFFFF?text=Marketing+Dashboard" 
                  alt="Campaign tracking illustration" 
                  className="w-64 h-40 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Campaigns;