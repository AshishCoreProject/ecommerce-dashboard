import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { TrendingUp, Calendar, Clock, Download, Printer } from 'lucide-react';

const Attribution = () => {
  // Mock data for the chart
  const chartData = [
    { date: 'Aug 16', sessions: 0 },
    { date: 'Aug 17', sessions: 0 },
    { date: 'Aug 18', sessions: 0 },
    { date: 'Aug 19', sessions: 0 },
    { date: 'Aug 20', sessions: 0 },
    { date: 'Aug 21', sessions: 0 },
    { date: 'Aug 22', sessions: 0 },
    { date: 'Aug 23', sessions: 0 },
    { date: 'Aug 24', sessions: 0 },
    { date: 'Aug 25', sessions: 0 },
    { date: 'Aug 26', sessions: 0 },
    { date: 'Aug 27', sessions: 0 },
    { date: 'Aug 28', sessions: 0 },
    { date: 'Aug 29', sessions: 0 },
    { date: 'Aug 30', sessions: 0 },
    { date: 'Aug 31', sessions: 0 },
    { date: 'Sep 1', sessions: 0 },
    { date: 'Sep 2', sessions: 0 },
    { date: 'Sep 3', sessions: 0 },
    { date: 'Sep 4', sessions: 0 },
    { date: 'Sep 5', sessions: 0 },
    { date: 'Sep 6', sessions: 0 },
    { date: 'Sep 7', sessions: 0 },
    { date: 'Sep 8', sessions: 0 },
    { date: 'Sep 9', sessions: 0 },
    { date: 'Sep 10', sessions: 0 },
    { date: 'Sep 11', sessions: 0 },
    { date: 'Sep 12', sessions: 3 },
    { date: 'Sep 13', sessions: 0 }
  ];

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }:any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium text-gray-900">{label}</p>
          <p className="text-sm text-gray-600">Sessions: {payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <TrendingUp className="w-5 h-5 text-gray-500 mr-2" />
            <h1 className="text-2xl font-semibold text-gray-900">Attribution</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <select 
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>Channels</option>
              <option>Products</option>
              <option>Orders</option>
            </select>
            
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center">
              <Printer className="w-4 h-4 mr-1" />
              Print
            </button>
            
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center">
              <Download className="w-4 h-4 mr-1" />
              Export
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <button className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              Last 30 days
            </button>
            
            <select 
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          
          <div className="flex items-center">
            <button className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Last non-direct click
            </button>
          </div>
        </div>

        {/* Chart Container */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-medium text-gray-900">
              Sessions by top 5 channels over time
              <span className="ml-1">
                <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </h2>
          </div>
          
          <div style={{ height: 400 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sessions"
                  stroke="#0088FE"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={true}
                  animationDuration={1000}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attribution;