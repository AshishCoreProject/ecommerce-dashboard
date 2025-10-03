import React, { useState } from 'react';
import { Settings, Search, Clock, Calendar, Users, Tag } from 'lucide-react';

const CreateDiscount = () => {
  const [method, setMethod] = useState('Discount code');
  const [discountType, setDiscountType] = useState('Percentage');
  const [appliesTo, setAppliesTo] = useState('Specific collections');
  const [eligibility, setEligibility] = useState('All customers');
  const [minPurchase, setMinPurchase] = useState('No minimum requirements');
  const [maxUses, setMaxUses] = useState<(string | number)[]>([]);
  const [combinations, setCombinations] = useState<(string | number)[]>([]);
  const [setEndDate, setSetEndDate] = useState(false);

  // Mock data for dynamic preview
  const previewDetails = [
    'All customers',
    'No minimum purchase requirement',
    'No usage limits',
    "Can't combine with other discounts",
    'Active from today',
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Settings size={20} />
        <h1 className="text-xl font-semibold text-gray-800">Create discount</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Method Selection */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Amount off products</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Method</label>
              <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                <button
                  onClick={() => setMethod('Discount code')}
                  className={`px-4 py-2 text-sm font-medium transition ${
                    method === 'Discount code'
                      ? 'bg-gray-200 text-gray-800'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Discount code
                </button>
                <button
                  onClick={() => setMethod('Automatic discount')}
                  className={`px-4 py-2 text-sm font-medium transition ${
                    method === 'Automatic discount'
                      ? 'bg-gray-200 text-gray-800'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Automatic discount
                </button>
              </div>
            </div>

            {method === 'Discount code' && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Discount Code
                </label>
                <div className="flex justify-between items-center">
                  <input
                    type="text"
                    placeholder="Enter discount code"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button className="text-sm text-blue-600 hover:text-blue-800 ml-2">
                    Generate random code
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Customers must enter this code at checkout.
                </p>
              </div>
            )}
          </div>

          {/* Discount Value */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Discount Value</h2>
            <div className="flex gap-3 mb-4">
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Percentage">Percentage</option>
                <option value="Fixed amount">Fixed amount</option>
              </select>
              <input
                type="number"
                placeholder="0"
                className="w-40 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-gray-500 font-medium mt-3">%</span>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Applies to
              </label>
              <select
                value={appliesTo}
                onChange={(e) => setAppliesTo(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Specific collections">Specific collections</option>
                <option value="All products">All products</option>
                <option value="Specific products">Specific products</option>
              </select>
            </div>

            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search size={16} className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search collections"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                Browse
              </button>
            </div>
          </div>

          {/* Eligibility */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Eligibility</h2>
            <p className="text-sm text-gray-600 mb-4">Available on all sales channels</p>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="eligibility"
                  value="All customers"
                  checked={eligibility === 'All customers'}
                  onChange={() => setEligibility('All customers')}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">All customers</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="eligibility"
                  value="Specific customer segments"
                  checked={eligibility === 'Specific customer segments'}
                  onChange={() => setEligibility('Specific customer segments')}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Specific customer segments</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="eligibility"
                  value="Specific customers"
                  checked={eligibility === 'Specific customers'}
                  onChange={() => setEligibility('Specific customers')}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Specific customers</span>
              </label>
            </div>
          </div>

          {/* Minimum Purchase Requirements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Minimum purchase requirements</h2>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="minPurchase"
                  value="No minimum requirements"
                  checked={minPurchase === 'No minimum requirements'}
                  onChange={() => setMinPurchase('No minimum requirements')}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">No minimum requirements</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="minPurchase"
                  value="Minimum purchase amount"
                  checked={minPurchase === 'Minimum purchase amount'}
                  onChange={() => setMinPurchase('Minimum purchase amount')}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Minimum purchase amount (₹)</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="minPurchase"
                  value="Minimum quantity of items"
                  checked={minPurchase === 'Minimum quantity of items'}
                  onChange={() => setMinPurchase('Minimum quantity of items')}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Minimum quantity of items</span>
              </label>
            </div>
          </div>

          {/* Maximum Discount Uses */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Maximum discount uses</h2>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={maxUses.includes('total')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setMaxUses([...maxUses, 'total']);
                    } else {
                      setMaxUses(maxUses.filter((item) => item !== 'total'));
                    }
                  }}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Limit number of times this discount can be used in total</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={maxUses.includes('perCustomer')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setMaxUses([...maxUses, 'perCustomer']);
                    } else {
                      setMaxUses(maxUses.filter((item) => item !== 'perCustomer'));
                    }
                  }}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Limit to one use per customer</span>
              </label>
            </div>
          </div>

          {/* Combinations */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Combinations</h2>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={combinations.includes('product')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setCombinations([...combinations, 'product']);
                    } else {
                      setCombinations(combinations.filter((item) => item !== 'product'));
                    }
                  }}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Product discounts</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={combinations.includes('order')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setCombinations([...combinations, 'order']);
                    } else {
                      setCombinations(combinations.filter((item) => item !== 'order'));
                    }
                  }}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Order discounts</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={combinations.includes('shipping')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setCombinations([...combinations, 'shipping']);
                    } else {
                      setCombinations(combinations.filter((item) => item !== 'shipping'));
                    }
                  }}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">Shipping discounts</span>
              </label>
            </div>
          </div>

          {/* Active Dates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Active dates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start date</label>
                <div className="flex items-center">
                  <Calendar size={16} className="text-gray-400 mr-2" />
                  <input
                    type="date"
                    defaultValue="2025-09-16"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start time (IST)</label>
                <div className="flex items-center">
                  <Clock size={16} className="text-gray-400 mr-2" />
                  <input
                    type="time"
                    defaultValue="11:34"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="setEndDate"
                checked={setEndDate}
                onChange={(e) => setSetEndDate(e.target.checked)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="setEndDate" className="ml-2 text-gray-700">
                Set end date
              </label>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Preview Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-sm font-medium text-gray-800 mb-2">No discount code yet</h3>
            <p className="text-sm text-gray-500 mb-4">Code</p>

            <h3 className="text-sm font-medium text-gray-800 mb-2">Type</h3>
            <p className="text-sm text-gray-700 mb-4">
              Amount off products
              <br />
              <span className="flex items-center text-gray-500 text-xs mt-1">
                <Tag size={14} className="mr-1" />
                Product discount
              </span>
            </p>

            <h3 className="text-sm font-medium text-gray-800 mb-2">Details</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              {previewDetails.map((detail, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-gray-400 mr-1">•</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Sales Channel Access */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-sm font-medium text-gray-800 mb-3">Sales channel access</h3>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700 text-sm">
                Allow discount to be featured on selected channels
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end mt-6">
        <button className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition">
          Save
        </button>
      </div>
    </div>
  );
};

export default CreateDiscount;