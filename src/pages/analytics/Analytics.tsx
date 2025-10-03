import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartBar,
  RefreshCw,
  ExternalLink,
  Calendar,
  IndianRupee,
} from 'lucide-react';

const Analytics = () => {
  // Mock data for line chart (Sales Over Time)
  const salesData = [
    { hour: '12 AM', today: 2, yesterday: 1 },
    { hour: '2 AM', today: 4, yesterday: 2 },
    { hour: '4 AM', today: 3, yesterday: 3 },
    { hour: '6 AM', today: 5, yesterday: 2 },
    { hour: '8 AM', today: 6, yesterday: 4 },
    { hour: '10 AM', today: 8, yesterday: 6 },
    { hour: '12 PM', today: 10, yesterday: 8 },
    { hour: '2 PM', today: 7, yesterday: 6 },
    { hour: '4 PM', today: 12, yesterday: 9 },
    { hour: '6 PM', today: 15, yesterday: 10 },
    { hour: '8 PM', today: 18, yesterday: 12 },
    { hour: '10 PM', today: 20, yesterday: 14 },
  ];

  // Sales breakdown summary
  const salesBreakdown = [
    { name: 'Gross sales', value: 1200 },
    { name: 'Discounts', value: 200 },
    { name: 'Returns', value: 100 },
    { name: 'Net sales', value: 900 },
    { name: 'Shipping charges', value: 50 },
    { name: 'Return fees', value: 20 },
    { name: 'Taxes', value: 80 },
    { name: 'Total sales', value: 1050 },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <ChartBar size={20} />
          <h1 className="text-xl font-semibold text-gray-800">Analytics</h1>
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition">
            <RefreshCw size={16} />
          </button>
          <button className="p-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition">
            <ExternalLink size={16} />
          </button>
          <button className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition">
            Customize
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
          <Calendar size={16} />
          Today
        </button>
        <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
          Compare to: Sep 15, 2025
        </button>
        <button className="flex items-center gap-1 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
          <IndianRupee size={15} />
          INR
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { title: 'Gross sales', value: '₹1200' },
          { title: 'Returning customer rate', value: '24%' },
          { title: 'Orders fulfilled', value: '48' },
          { title: 'Orders', value: '52' },
        ].map((kpi, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-800">{kpi.title}</h3>
              <div className="text-xs text-gray-400">—</div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-gray-800">
                {kpi.value}
              </span>
              <span className="text-sm text-gray-500">—</span>
            </div>
            <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-1/3"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Over Time Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">
            Sales Over Time
          </h2>
          <div style={{ height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="today"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="yesterday"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">
            Total Sales Breakdown
          </h2>
          <div className="space-y-3">
            {salesBreakdown.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center text-sm"
              >
                <span
                  className={`${
                    item.name === 'Total sales'
                      ? 'font-medium text-blue-600'
                      : 'text-gray-700'
                  }`}
                >
                  {item.name}
                </span>
                <span className="font-medium text-gray-800">
                  ₹{item.value.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Link */}
      <div className="mt-6 text-center text-gray-600 text-sm">
        Learn more about{' '}
        <a href="#" className="text-blue-600 hover:underline">
          analytics
        </a>
      </div>
    </div>
  );
};

export default Analytics;
