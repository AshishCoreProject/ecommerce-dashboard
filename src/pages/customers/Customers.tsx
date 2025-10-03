import React from 'react';
import { User, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const  Customers= () => {
  const navigate = useNavigate();
  const handleRoute = () => navigate('new')
  
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <User className="w-5 h-5 text-gray-500 mr-2" />
          <h1 className="text-2xl font-semibold text-gray-900">Customers</h1>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              {/* Left Content */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Everything customers-related in one place
                </h2>
                <p className="text-gray-600 mb-6">
                  Manage customer details, see customer order history, and group customers into segments.
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <button onClick={handleRoute} className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add customer
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    Import customers
                  </button>
                </div>
              </div>

              {/* Right Image */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-100 rounded-xl transform rotate-3"></div>
                  <img 
                    src="https://placehold.co/200x200/6366F1/FFFFFF?text=Customer+Profile" 
                    alt="Customer profile illustration" 
                    className="relative w-40 h-40 object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="bg-gray-50 px-8 py-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="font-medium text-gray-900 mb-1">Get customers with apps</h3>
                <p className="text-gray-600 text-sm">
                  Grow your customer list by adding a lead capture form to your store and marketing.
                </p>
              </div>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm">
                See app recommendations
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Learn more about <Link to="#" className="text-blue-600 hover:text-blue-800 underline">customers</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Customers;