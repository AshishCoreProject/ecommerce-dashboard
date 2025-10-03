import React, { useState } from 'react';
import { ArrowLeft, File, Copy, Plus, Check, Trash2, Edit, Menu, Search, DollarSign, Scale, TrendingUp, Package, Weight, Truck, Calendar, Eye, EyeOff, HelpCircle, X } from 'lucide-react';

const AddProducts = () => {
  const [formData, setFormData] = useState({
    title: 'Short sleeve t-shirt',
    description: '',
    status: 'Active',
    publishing: ['Online Store', 'Point of Sale'],
    type: '',
    vendor: '',
    collections: '',
    tags: '',
    themeTemplate: 'Default product',
    price: '0.00',
    compareAtPrice: '0.00',
    chargeTax: true,
    costPerItem: '0.00',
    profit: '--',
    margin: '--',
    trackQuantity: true,
    quantity: '0',
    continueSelling: false,
    hasSKU: false,
    isPhysicalProduct: true,
    package: 'Store default',
    productWeight: '0.0',
    weightUnit: 'kg'
  });

  const handleChange = (e:any) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePublishingChange = (channel:any) => {
    setFormData(prev => ({
      ...prev,
      publishing: prev.publishing.includes(channel)
        ? prev.publishing.filter(c => c !== channel)
        : [...prev.publishing, channel]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center mb-6">
          <button className="text-gray-500 hover:text-gray-700">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900 ml-2">Add product</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title Field */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Short sleeve t-shirt"
              />
            </div>

            {/* Description Field */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 flex items-center justify-between border-b border-gray-200">
                  <div className="flex items-center space-x-2">
                    <select className="text-sm border-none outline-none bg-transparent">
                      <option>Paragraph</option>
                    </select>
                    <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                    <File className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  className="w-full h-40 px-4 py-3 border-none outline-none resize-none"
                  placeholder="Enter product description..."
                ></textarea>
              </div>
            </div>

            {/* Media Upload */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Media</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                <div className="space-y-2">
                  <div className="flex justify-center space-x-4">
                    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors">
                      Upload new
                    </button>
                    <button className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors">
                      Select existing
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">Accepts images, videos, or 3D models</p>
                </div>
              </div>
            </div>

            {/* Category */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="relative">
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  defaultValue="Choose a product category"
                >
                  <option>Choose a product category</option>
                  <option>Apparel</option>
                  <option>Electronics</option>
                  <option>Home & Garden</option>
                </select>
                <Menu className="w-5 h-5 absolute right-3 top-3.5 text-gray-400" />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Determines tax rates and adds metafields to improve search, filters, and cross-channel sales
              </p>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-4">Pricing</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">₹</span>
                    <input
                      type="text"
                      value={formData.price}
                      onChange={handleChange}
                      name="price"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Compare-at price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">₹</span>
                    <input
                      type="text"
                      value={formData.compareAtPrice}
                      onChange={handleChange}
                      name="compareAtPrice"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="chargeTax"
                  checked={formData.chargeTax}
                  onChange={handleChange}
                  name="chargeTax"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="chargeTax" className="ml-2 block text-sm text-gray-700">
                  Charge tax on this product
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Cost per item</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">₹</span>
                    <input
                      type="text"
                      value={formData.costPerItem}
                      onChange={handleChange}
                      name="costPerItem"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Profit</label>
                  <input
                    type="text"
                    value={formData.profit}
                    onChange={handleChange}
                    name="profit"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Margin</label>
                  <input
                    type="text"
                    value={formData.margin}
                    onChange={handleChange}
                    name="margin"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* Inventory */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-4">Inventory</h3>
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="trackQuantity"
                  checked={formData.trackQuantity}
                  onChange={handleChange}
                  name="trackQuantity"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="trackQuantity" className="ml-2 block text-sm text-gray-700">
                  Track quantity
                </label>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={handleChange}
                  name="quantity"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Shop location</label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="continueSelling"
                      checked={formData.continueSelling}
                      onChange={handleChange}
                      name="continueSelling"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="continueSelling" className="ml-2 block text-sm text-gray-700">
                      Continue selling when out of stock
                    </label>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="hasSKU"
                  checked={formData.hasSKU}
                  onChange={handleChange}
                  name="hasSKU"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="hasSKU" className="ml-2 block text-sm text-gray-700">
                  This product has a SKU or barcode
                </label>
              </div>
            </div>

            {/* Shipping */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-4">Shipping</h3>
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="isPhysicalProduct"
                  checked={formData.isPhysicalProduct}
                  onChange={handleChange}
                  name="isPhysicalProduct"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="isPhysicalProduct" className="ml-2 block text-sm text-gray-700">
                  This is a physical product
                </label>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Package</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    value={formData.package}
                    onChange={handleChange}
                    name="package"
                  >
                    <option>Store default</option>
                    <option>Sample box - 22 × 13.7 × 4.2 cm, 0 kg</option>
                  </select>
                  <Menu className="w-5 h-5 absolute right-3 top-3.5 text-gray-400" />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Product weight</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={formData.productWeight}
                    onChange={handleChange}
                    name="productWeight"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <select
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={formData.weightUnit}
                    onChange={handleChange}
                    name="weightUnit"
                  >
                    <option>kg</option>
                    <option>g</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center">
                <button className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors">
                  <Plus className="w-4 h-4 mr-1" />
                  Add customs information
                </button>
              </div>
            </div>

            {/* Variants */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-4">Variants</h3>
              <button className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors">
                <Plus className="w-4 h-4 mr-1" />
                Add options like size or color
              </button>
            </div>

            {/* Search Engine Listing */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-medium text-gray-700">Search engine listing</h3>
                <button className="text-gray-500 hover:text-gray-700">
                  <HelpCircle className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-gray-600">
                Add a title and description to see how this product might appear in a search engine listing
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Status</h3>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                value={formData.status}
                onChange={handleChange}
                name="status"
              >
                <option>Active</option>
                <option>Draft</option>
                <option>Archived</option>
              </select>
            </div>

            {/* Publishing */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-medium text-gray-700">Publishing</h3>
                <button className="text-blue-600 text-sm hover:text-blue-800 transition-colors">Manage</button>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handlePublishingChange('Online Store')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    formData.publishing.includes('Online Store')
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Online Store
                  {formData.publishing.includes('Online Store') && <Check className="w-4 h-4 inline-block ml-1" />}
                </button>
                <button
                  onClick={() => handlePublishingChange('Point of Sale')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    formData.publishing.includes('Point of Sale')
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Point of Sale
                  {formData.publishing.includes('Point of Sale') && <Check className="w-4 h-4 inline-block ml-1" />}
                </button>
              </div>
            </div>

            {/* Product Organization */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <h3 className="text-sm font-medium text-gray-700">Product organization</h3>
                <button className="ml-2 text-gray-500 hover:text-gray-700">
                  <HelpCircle className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <input
                    type="text"
                    value={formData.type}
                    onChange={handleChange}
                    name="type"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vendor</label>
                  <input
                    type="text"
                    value={formData.vendor}
                    onChange={handleChange}
                    name="vendor"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Collections</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.collections}
                      onChange={handleChange}
                      name="collections"
                      className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={handleChange}
                    name="tags"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Theme Template */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Theme template</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                value={formData.themeTemplate}
                onChange={handleChange}
                name="themeTemplate"
              >
                <option>Default product</option>
                <option>Custom template</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProducts;