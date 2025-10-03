import { Globe, Search, ArrowRight, ExternalLink, Settings, ArrowUpDown, ChartArea } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Markets = () => {
  const navigate = useNavigate();
  const handleRoute = ()=> navigate("new");
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Globe size={20} />
          <h1 className="text-xl font-semibold text-gray-800">Markets</h1>
        </div>
        <div className="flex gap-3">
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 transition flex items-center gap-2">
            <ChartArea size={16} />
            Graph view
          </button>
          <button onClick={handleRoute} className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition">
            Create market
          </button> 
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Search Bar */}
        <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-2">
          <button className="p-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition">
            <ArrowRight size={16} />
          </button>
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search in all markets"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition">
            <ArrowUpDown size={16}/>
          </button>
        </div>

        {/* Table Header */}
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center justify-start">
              <span>Market</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
            <div>Status</div>
            <div>Includes</div>
            <div>Customizations</div>
          </div>
        </div>

        {/* Table Body */}
        <div className="px-4 py-3">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Globe size={16} className="text-gray-500" />
              <span className="font-medium text-gray-800">India</span>
            </div>
            <div>
              <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                Active
              </span>
            </div>
            <div className="flex items-center gap-2">
              <img src="https://placehold.co/20x12/FF9933/FFFFFF?text=IN" alt="India flag" className="w-5 h-3" />
              <span className="text-gray-700">India</span>
            </div>
            <div className="flex items-center gap-1">
              <Settings size={16} className="text-gray-500" />
              <span className="text-gray-500">$₹</span>
            </div>
          </div>

          {/* Create International Market Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <ExternalLink size={16} className="text-purple-600" />
              <span className="text-purple-600 cursor-pointer hover:underline">
                Create International Market
              </span>
              <span className="bg-purple-100 text-purple-600 text-sm font-medium px-2 py-1 rounded-full">
                +
              </span>
            </div>
            <div></div>
            <div></div>
            <div className="text-right">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Link */}
      <div className="mt-6 text-center text-gray-600 text-sm">
        Learn more about{' '}
        <a href="#" className="text-blue-600 hover:underline">
          markets
        </a>
      </div>
    </div>
  );
};

export default Markets;