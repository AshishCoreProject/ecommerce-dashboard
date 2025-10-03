import React, { useState } from 'react';
import { Search, Plus, MoreHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSegments, setSelectedSegments] = useState<number[]>([]);
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  const segments = [
    {
      id: 1,
      name: 'Customers who have purchased at least once',
      percentage: '0%',
      lastActivity: 'Created on Sep 11, 2025',
      createdBy: 'Shopify',
      icon: 'S'
    },
    {
      id: 2,
      name: 'Email subscribers',
      percentage: '0%',
      lastActivity: 'Created on Sep 11, 2025',
      createdBy: 'Shopify',
      icon: 'S'
    },
    {
      id: 3,
      name: 'Abandoned checkouts in the last 30 days',
      percentage: '0%',
      lastActivity: 'Created on Sep 11, 2025',
      createdBy: 'Shopify',
      icon: 'S'
    },
    {
      id: 4,
      name: 'Customers who have purchased more than once',
      percentage: '0%',
      lastActivity: 'Created on Sep 11, 2025',
      createdBy: 'Shopify',
      icon: 'S'
    },
    {
      id: 5,
      name: 'Customers who haven\'t purchased',
      percentage: '0%',
      lastActivity: 'Created on Sep 11, 2025',
      createdBy: 'Shopify',
      icon: 'S'
    }
  ];

  const handleSelectSegment = (segmentId:any) => {
    setSelectedSegments(prev => 
      prev.includes(segmentId) 
        ? prev.filter(id => id !== segmentId)
        : [...prev, segmentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedSegments.length === segments.length) {
      setSelectedSegments([]);
    } else {
      setSelectedSegments(segments.map(segment => segment.id));
    }
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const sortedSegments = [...segments].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        {/* Table Header */}
        <div className="bg-gray-50 px-6 py-3">
        <div className="grid grid-cols-12 gap-4">
            <div className="col-span-1">
            <input
                type="checkbox"
                checked={selectedSegments.length === segments.length && segments.length > 0}
                onChange={handleSelectAll}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            </div>
            <div className="col-span-5">
            <span className="text-sm font-medium text-gray-700">Name</span>
            </div>
            <div className="col-span-2 text-right">
            <span className="text-sm font-medium text-gray-700">% of customers</span>
            </div>
            <div className="col-span-2 text-right cursor-pointer flex items-center justify-end"
                onClick={toggleSortOrder}>
            <span className="text-sm font-medium text-gray-700">Last activity</span>
            <svg 
                className={`w-4 h-4 ml-1 ${sortOrder === 'asc' ? 'transform rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
            </div>
            <div className="col-span-2">
            <span className="text-sm font-medium text-gray-700">Created by</span>
            </div>
        </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-200">
        {sortedSegments.map((segment) => (
            <div key={segment.id} className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150">
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-1">
                <input
                    type="checkbox"
                    checked={selectedSegments.includes(segment.id)}
                    onChange={() => handleSelectSegment(segment.id)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                </div>
                <div className="col-span-5 font-medium text-gray-900">
                {segment.name}
                </div>
                <div className="col-span-2 text-right text-sm text-gray-700">
                {segment.percentage}
                </div>
                <div className="col-span-2 text-right text-sm text-gray-700">
                {segment.lastActivity}
                </div>
                <div className="col-span-2 flex items-center">
                <div className="flex items-center">
                    <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center mr-2">
                    <span className="text-green-600 font-bold text-xs">{segment.icon}</span>
                    </div>
                    <span className="text-sm text-gray-700">{segment.createdBy}</span>
                </div>
                </div>
            </div>
            </div>
        ))}
        </div>


        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Learn more about <Link to="#" className="text-blue-600 hover:text-blue-800 underline">segments</Link></p>
        </div>
      </div>
    </div>
  );
};

export default App;