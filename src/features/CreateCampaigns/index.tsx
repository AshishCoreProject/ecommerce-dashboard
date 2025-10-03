import React, { useState } from 'react';
import { Folder, Plus, Info, Settings, Link as LinkIcon, QrCode } from 'lucide-react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

const CreateCampaigns = () => {
  const [campaignName, setCampaignName] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);

  // Mock data for the campaign
  const campaignData = {
    id: 'de3ada',
    name: '',
    shareableLinks: [
      {
        shortUrl: '/s/de3ada',
        fullUrl: '/?utm_campaign=de3ada&utm_source=facebook&utm_medium=social'
      }
    ]
  };

  const handleSaveCampaignName = () => {
    if (campaignName.trim()) {
      // In a real CreateCampaigns, this would save the campaign name
      console.log('Campaign name saved:', campaignName);
      setIsEditingName(false);
    }
  };

  const handleCancelEditName = () => {
    setIsEditingName(false);
    setCampaignName(campaignData.name || '');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Folder className="w-5 h-5 text-gray-500 mr-2" />
            <h1 className="text-2xl font-semibold text-gray-900">Create campaign</h1>
            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Draft
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 rounded-lg transition-colors duration-200 flex items-center">
              <Info className="w-4 h-4 mr-1" />
              Help
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 rounded-lg transition-colors duration-200 flex items-center">
              <Settings className="w-4 h-4 mr-1" />
              Settings
            </button>
          </div>
        </div>

        {/* Date Filter and Attribution Model */}
        <div className="flex items-center justify-between mb-6">
          <button className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Year to date
          </button>
          
          <div className="flex items-center space-x-4">
            <button className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Last non-direct click
            </button>
            
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 rounded-lg transition-colors duration-200 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Sessions</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Sales</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Orders</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Average order value</p>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Sessions by channel</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Sales by channel</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Sessions by UTM parameters</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Sales by UTM parameters</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Orders from new vs. returning customers</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Sales by order</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Items sold by product</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">Sessions by device</h3>
                <div className="h-64 bg-gray-50 rounded-lg"></div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-sm font-medium text-gray-500 mb-4">Sessions by location</h3>
              <div className="h-64 bg-gray-50 rounded-lg"></div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Campaign Name */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="mb-4">
                <label htmlFor="campaign-name" className="block text-sm font-medium text-gray-700 mb-1">
                  Campaign name
                </label>
                {isEditingName ? (
                  <div className="flex">
                    <input
                      type="text"
                      id="campaign-name"
                      value={campaignName}
                      onChange={(e) => setCampaignName(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter campaign name"
                    />
                    <div className="ml-2 flex space-x-1">
                      <button
                        onClick={handleSaveCampaignName}
                        className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEditName}
                        className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="flex-1 text-gray-700 hover:text-gray-900"
                    >
                      {campaignData.name || 'Click to add campaign name'}
                    </button>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="ml-2 text-gray-400 hover:text-gray-600"
                    >
                      <EditIcon />
                    </button>
                  </div>
                )}
              </div>
              
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700">ID</p>
                <p className="text-sm text-gray-600">{campaignData.id}</p>
              </div>
            </div>

            {/* Shareable Links */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Shareable links</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center mb-2">
                  <QrCode className="w-5 h-5 text-gray-500 mr-2" />
                  <code className="text-sm text-gray-700">{campaignData.shareableLinks[0].shortUrl}</code>
                </div>
                <div className="truncate text-sm text-gray-500">
                  {campaignData.shareableLinks[0].fullUrl}
                </div>
              </div>
            </div>

            {/* Auto-match Rules */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Auto-match rules</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-gray-600">Create rules to automatically assign traffic</p>
            </div>

            {/* Campaign Activities */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Campaign activities</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-gray-600">Manually assign existing marketing traffic</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Custom Edit Icon Component
const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

export default CreateCampaigns;