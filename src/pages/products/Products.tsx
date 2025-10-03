import React from 'react';
import { Plus, Download, Search, Filter, ArrowUpDown } from 'lucide-react';
import {useNavigate } from 'react-router-dom';

const Products = () => {
  const navigate = useNavigate();
  const handleAddProductRoute = () => {
    navigate('/products/addnew');
  }

  return (
    <>
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center mb-6">
          <button className="text-gray-500 hover:text-gray-700">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-gray-900 ml-2">Products</h1>
        </div>
        

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header with tabs and actions */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex space-x-2">
              <button className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                All
              </button>
              <button className="p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
                <Plus className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
              <button className="p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
                <ArrowUpDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Add your products</h2>
                <p className="text-gray-600 mb-6">Start by stocking your store with products your customers will love</p>
                
                <div className="flex space-x-4">
                  <button onClick={handleAddProductRoute}  className="flex items-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium">
                    <Plus className="w-4 h-4 mr-2" />
                    Add product
                  </button>
                  <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                    <Download className="w-4 h-4 mr-2" />
                    Import
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="w-32 h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                  <img src="https://placehold.co/128x128/6366f1/ffffff?text=Shoe" alt="Sneaker" className="w-24 h-24 object-contain" />
                </div>
                <div className="w-32 h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                  <img src="https://placehold.co/128x128/10b981/ffffff?text=Vase" alt="Vase" className="w-24 h-24 object-contain" />
                </div>
                <div className="w-32 h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                  <img src="https://placehold.co/128x128/f59e0b/ffffff?text=Lipstick" alt="Lipstick" className="w-24 h-24 object-contain" />
                </div>
                <div className="w-32 h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                  <img src="https://placehold.co/128x128/8b5cf6/ffffff?text=Sunglasses" alt="Sunglasses" className="w-24 h-24 object-contain" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Find products to sell</h3>
            <p className="text-gray-600 mb-4">Have dropshipping or print on demand products shipped directly from the supplier to your customer, and only pay for what you sell.</p>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              Browse product sourcing apps
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Products;
