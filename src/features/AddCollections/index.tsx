import React, { useState } from 'react';
import { Plus, Image, Search, Link, Code, FileText, Settings } from 'lucide-react';

// Since Quill is not available in the current environment, I'll create a mock implementation
const QuillEditor = ({ value, onChange }:any) => {
  const [editorValue, setEditorValue] = useState(value || '');

  const handleEditorChange = (e:any) => {
    setEditorValue(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 flex items-center justify-between">
        <div className="flex space-x-1">
          <select className="text-sm text-gray-700 bg-transparent border-none outline-none">
            <option>Paragraph</option>
            <option>Heading 1</option>
            <option>Heading 2</option>
          </select>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 4h12v16H6V4z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v4m0 0l-3 3m3-3l3 3" />
            </svg>
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h1" />
            </svg>
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5.418M17 8l4 4m-4-4V8m-1 16l-4-4m4 4V8" />
            </svg>
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <Link className="w-4 h-4" />
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <Image className="w-4 h-4" />
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <FileText className="w-4 h-4" />
          </button>
          <button className="p-1 text-gray-600 hover:text-gray-800">
            <Code className="w-4 h-4" />
          </button>
        </div>
        <button className="p-1 text-gray-600 hover:text-gray-800">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
      <textarea
        value={editorValue}
        onChange={handleEditorChange}
        className="w-full p-4 h-40 border-none outline-none resize-none"
        placeholder="Start typing your description..."
      />
    </div>
  );
};

const AddCollection = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [collectionType, setCollectionType] = useState('manual');
  const [image, setImage] = useState(null);
  const [themeTemplate, setThemeTemplate] = useState('Default collection');
  const [salesChannels, setSalesChannels] = useState({
    onlineStore: true,
    pointOfSale: false
  });

  const handleImageUpload = (e:any) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event:any) => {
        setImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    console.log('Saving collection:', {
      title,
      description,
      collectionType,
      image,
      themeTemplate,
      salesChannels
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-center mb-6">
          <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h1" />
          </svg>
          <h1 className="text-xl font-semibold text-gray-900">Add collection</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Summer collection, Under $100, Staff picks"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <QuillEditor value={description} onChange={setDescription} />
              </div>
            </div>

            {/* Collection Type */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Collection type</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <input
                      type="radio"
                      id="manual"
                      name="collection-type"
                      checked={collectionType === 'manual'}
                      onChange={() => setCollectionType('manual')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="manual" className="block text-sm font-medium text-gray-900">
                      Manual
                    </label>
                    <p className="text-sm text-gray-500 mt-1">
                      Add products to this collection one by one.{' '}
                      <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                        Learn more about manual collections.
                      </a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <input
                      type="radio"
                      id="smart"
                      name="collection-type"
                      checked={collectionType === 'smart'}
                      onChange={() => setCollectionType('smart')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="smart" className="block text-sm font-medium text-gray-900">
                      Smart
                    </label>
                    <p className="text-sm text-gray-500 mt-1">
                      Existing and future products that match the conditions you set will automatically be added to this collection.{' '}
                      <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                        Learn more about smart collections.
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Products</h3>
              <div className="flex flex-col md:flex-row gap-3 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button className="px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200">
                  Browse
                </button>
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Sort: Best selling</option>
                  <option>Newest</option>
                  <option>Price: Low to high</option>
                  <option>Price: High to low</option>
                </select>
              </div>
              
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="w-12 h-12 mb-4">
                  <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-600 mb-2">There are no products in this collection.</p>
                <p className="text-gray-500">Search or browse to add products.</p>
              </div>
            </div>

            {/* Search Engine Listing */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Search engine listing</h3>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-600">
                Add a title and description to see how this collection might appear in a search engine listing
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publishing */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Publishing</h3>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Manage</button>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Sales channels</p>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="online-store"
                      checked={salesChannels.onlineStore}
                      onChange={() => setSalesChannels({...salesChannels, onlineStore: !salesChannels.onlineStore})}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label htmlFor="online-store" className="ml-2 block text-sm text-gray-700">Online Store</label>
                    <button className="ml-auto p-1 text-gray-400 hover:text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.638 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="point-of-sale"
                      checked={salesChannels.pointOfSale}
                      onChange={() => setSalesChannels({...salesChannels, pointOfSale: !salesChannels.pointOfSale})}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label htmlFor="point-of-sale" className="ml-2 block text-sm text-gray-700">Point of Sale</label>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Image</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label 
                  htmlFor="image-upload"
                  className="cursor-pointer inline-flex items-center justify-center w-full"
                >
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200">
                    Add image
                  </button>
                </label>
                <p className="mt-2 text-sm text-gray-500">or drop an image to upload</p>
              </div>
            </div>

            {/* Theme Template */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Theme template</h3>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Default collection</option>
                <option>Grid collection</option>
                <option>List collection</option>
              </select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end mt-8">
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors duration-200"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCollection;