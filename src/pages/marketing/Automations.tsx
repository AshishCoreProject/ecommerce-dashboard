import React from 'react';
import { Settings } from 'lucide-react';

const Automations = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Settings size={20} />
          <h1 className="text-xl font-semibold text-gray-800">Automations</h1>
        </div>
        <button className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition">
          View templates
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Top Section */}
        <div className="p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Automate multi-channel customer journeys
            </h2>
            <p className="text-gray-600 mb-4">
              Marketing automations are set up once and run for as long as you want.
            </p>
            <button className="bg-gray-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800">
              View templates
            </button>
          </div>

          {/* Flow Diagram SVG */}
          <div className="w-64 h-64 relative">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Background circle */}
              <circle cx="100" cy="100" r="90" fill="#f3f4f6" opacity="0.5" />

              {/* Top rectangle */}
              <rect x="40" y="30" width="120" height="30" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="1" />
              <path d="M50 45 L50 45" fill="none" stroke="#4ade80" strokeWidth="12" strokeLinecap="round" />
              <rect x="60" y="35" width="60" height="10" rx="4" fill="#4ade80" />
              <rect x="130" y="35" width="40" height="10" rx="4" fill="#d1d5db" />
              <circle cx="175" cy="40" r="5" fill="#d1d5db" />

              {/* Lines connecting blocks */}
              <line x1="100" y1="60" x2="100" y2="80" stroke="#d1d5db" strokeWidth="2" />
              <line x1="100" y1="80" x2="80" y2="100" stroke="#d1d5db" strokeWidth="2" />
              <line x1="100" y1="80" x2="120" y2="100" stroke="#d1d5db" strokeWidth="2" />

              {/* Bottom left block */}
              <rect x="60" y="100" width="60" height="30" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="1" />
              <rect x="70" y="110" width="40" height="10" rx="4" fill="#ef4444" />
              <rect x="115" y="110" width="40" height="10" rx="4" fill="#d1d5db" />

              {/* Bottom right block */}
              <rect x="120" y="100" width="60" height="30" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="1" />
              <rect x="130" y="110" width="40" height="10" rx="4" fill="#f59e0b" />
              <rect x="175" y="110" width="40" height="10" rx="4" fill="#d1d5db" />

              {/* Final connector lines */}
              <line x1="80" y1="130" x2="80" y2="150" stroke="#d1d5db" strokeWidth="2" />
              <line x1="120" y1="130" x2="120" y2="150" stroke="#d1d5db" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Footer Section */}
        <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
          <h3 className="font-medium text-gray-800 mb-1">Turn visitors into subscribers</h3>
          <p className="text-gray-600 text-sm">
            From opt-in forms to automated welcome emails and marketing campaigns, set your business growth in motion.{' '}
            <a href="#" className="text-blue-600 hover:underline">
              View case study
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Automations;