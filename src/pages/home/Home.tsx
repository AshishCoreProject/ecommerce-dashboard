import  { useState } from 'react';
import {SquarePen} from 'lucide-react';
import { useNavigate } from "react-router";
import { Outlet } from "react-router-dom";



const Home = () => {
  const navigate = useNavigate();
  const [storeName, setStoreName] = useState('');
  const [isEditingStoreName, setIsEditingStoreName] = useState(false);
  const [themeDescription, setThemeDescription] = useState('Modern handmade jewelry');
  const [isModalOpen, setIsModalOpen] = useState(false);
  

  const handleEditStoreName = () => {
    setIsEditingStoreName(true);
    setIsModalOpen(true);

  };

  const handleCancelStoreName = () => {
    setIsEditingStoreName(false);
  };

  const handleRoute = () => {
    navigate("/products")
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-semibold text-gray-900">Add store name</h1>
            <button 
              onClick={handleEditStoreName}
              className="text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
            >
              <SquarePen  size={20}/>
            </button>
          </div>
          {isModalOpen && (
              <div className={` ${isModalOpen ? ' bg-black/30' : ''} fixed inset-0 bg-opacity-50 flex items-center justify-center z-50`}>
                <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-4">
                  {/* Modal Header */}
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Edit profile</h2>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Modal Content */}
                  <div className="space-y-4">
                    <p className="text-gray-600 text-sm">
                      These details could be publicly available. Do not use your personal information.
                    </p>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Store name</label>
                      <input
                        type="text"
                        defaultValue="My Store"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">Appears on your website</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Store email</label>
                      <input
                        type="email"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Receives messages about your store. For sender email, go to{' '}
                        <a href="#" className="text-blue-600 underline">notification settings</a>.
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Store phone</label>
                      <input
                        type="tel"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="flex justify-end space-x-3 mt-6">
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => setIsModalOpen(false)} // You can add save logic here
                      className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Add Product Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="relative mb-6">
                <div className="w-64 h-64 relative rounded-lg overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1506326426992-32b61983f2fd?q=80&w=986&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Product placeholder"
                    className="w-full h-full object-cover"
                />
                </div>
            </div>

            <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Add your first product
            </h2>
            <p className="text-gray-600 mb-4">
                Start by adding a product and a few key details. Not ready?{" "}
                <a
                href="#"
                className="text-blue-600 hover:text-blue-800 font-medium"
                >
                Start with a sample product
                </a>
            </p>

                <div className="flex space-x-3">
                    <button onClick={handleRoute} className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium">
                    Add product
                    </button>
                    <button className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors border border-gray-300 rounded-lg">
                    Import
                    </button>
                </div>
            </div>


          {/* Design Store Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg opacity-50"></div>
              <div className="relative w-full h-64 bg-white rounded-lg border-2 border-dashed border-gray-300 overflow-hidden">
                <div className="absolute top-2 right-2 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-blue-200 rounded-full"></div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-16 border-2 border-dashed border-gray-300"></div>
                <div className="absolute bottom-2 left-2 w-8 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-6 h-8 bg-green-200 rounded-full"></div>
                </div>
                <div className="absolute bottom-2 right-2 w-8 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                  <div className="w-6 h-8 bg-pink-200 rounded-full"></div>
                </div>
                <div className="absolute top-4 left-4 w-24 h-16 bg-purple-100 rounded-lg"></div>
              </div>
            </div>
            
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Design your store</h2>
            <p className="text-gray-600 mb-4">
              Describe your business to generate custom themes or{' '}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                browse pre-designed themes
              </a>
            </p>
            
            <div className="flex space-x-3">
              <input
                type="text"
                value={themeDescription}
                onChange={(e) => setThemeDescription(e.target.value)}
                placeholder="Enter theme description"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="px-4 py-2 bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-lg transition-colors flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Generate</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Payment Methods */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Add payment methods</h2>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="w-12 h-8 bg-red-500 rounded flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="w-24 h-8 bg-gray-100 rounded flex items-center justify-center text-gray-600">
                and more
              </div>
            </div>
            <button className="w-full px-4 py-2 text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg transition-colors">
              Activate
            </button>
          </div>

          {/* Shipping Rates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Review your shipping rates</h2>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-6 bg-orange-500 rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="w-24 h-8 bg-gray-100 rounded flex items-center justify-center text-gray-600">
                Domestic
              </div>
              <div className="w-24 h-8 bg-gray-100 rounded flex items-center justify-center text-gray-600">
                and more
              </div>
            </div>
            <button className="w-full px-4 py-2 text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg transition-colors">
              Review
            </button>
          </div>

          {/* Domain Customization */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Customize your domain</h2>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-900">t1z7t5-xv.myshopify.com</span>
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h10a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <button className="w-full px-4 py-2 text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg transition-colors">
              Customize
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;