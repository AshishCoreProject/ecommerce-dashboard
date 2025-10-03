import React from 'react';
import { FileText, Search, Filter, Download } from 'lucide-react';

const Reports = () => {
  const reports = [
    { name: 'Interaction to Next Paint (INP): Over Time', category: 'Performance', lastViewed: '2023-10-15', createdBy: 'Shopify' },
    { name: 'Interaction to Next Paint (INP): Page Type', category: 'Performance', lastViewed: '2023-10-14', createdBy: 'Shopify' },
    { name: 'Interaction to Next Paint (INP): Page URL', category: 'Performance', lastViewed: '2023-10-13', createdBy: 'Shopify' },
    { name: 'Largest Contentful Paint (LCP): Over Time', category: 'Performance', lastViewed: '2023-10-12', createdBy: 'Shopify' },
    { name: 'Largest Contentful Paint (LCP): Page Type', category: 'Performance', lastViewed: '2023-10-11', createdBy: 'Shopify' },
    { name: 'Largest Contentful Paint (LCP): Page URL', category: 'Performance', lastViewed: '2023-10-10', createdBy: 'Shopify' },
    { name: 'Gross profit by POS location', category: 'Profit Margin', lastViewed: '2023-10-09', createdBy: 'Shopify' },
    { name: 'Gross profit by product', category: 'Profit Margin', lastViewed: '2023-10-08', createdBy: 'Shopify' },
    { name: 'Gross profit by product variant', category: 'Profit Margin', lastViewed: '2023-10-07', createdBy: 'Shopify' },
    { name: 'POS staff daily sales total', category: 'Retail Sales', lastViewed: '2023-10-06', createdBy: 'Shopify' },
    { name: 'POS staff sales total', category: 'Retail Sales', lastViewed: '2023-10-05', createdBy: 'Shopify' },
    { name: 'POS total sales by product', category: 'Retail Sales', lastViewed: '2023-10-04', createdBy: 'Shopify' },
    { name: 'POS total sales by product type', category: 'Retail Sales', lastViewed: '2023-10-03', createdBy: 'Shopify' },
    { name: 'POS total sales by product variant', category: 'Retail Sales', lastViewed: '2023-10-02', createdBy: 'Shopify' },
    { name: 'POS total sales by staff member', category: 'Retail Sales', lastViewed: '2023-10-01', createdBy: 'Shopify' },
    { name: 'POS total sales by vendor', category: 'Retail Sales', lastViewed: '2023-09-30', createdBy: 'Shopify' },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <FileText size={20} />
          <h1 className="text-xl font-semibold text-gray-800">Reports</h1>
        </div>
        <button className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition">
          New exploration
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Search and Filters */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="p-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition">
              <Download size={16} />
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-3">
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Created by</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Category</option>
            </select>
            <button className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition">
              <Filter size={14} />
              Benchmarks available
            </button>
          </div>
        </div>

        {/* Table Header */}
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 text-sm font-medium text-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center justify-start">
              <span>Name</span>
            </div>
            <div className="text-center">Category</div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <span>Last viewed</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="text-right">Created by</div>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-200">
          {reports.map((report, index) => (
            <div key={index} className={`px-6 py-4 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800">{report.name}</span>
                </div>
                <div className="text-center">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-200 text-gray-800 rounded-full">
                    {report.category}
                  </span>
                </div>
                <div className="text-center text-sm text-gray-600">{report.lastViewed}</div>
                <div className="flex items-center justify-end gap-2">
                  <img src="https://placehold.co/16x16/22C55E/FFFFFF?text=S" alt="Shopify" className="w-4 h-4" />
                  <span className="text-sm text-gray-700">{report.createdBy}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="p-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button className="p-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <span className="text-sm text-gray-700">101-150</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;