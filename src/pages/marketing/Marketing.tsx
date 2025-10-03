import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { TrendingUp, BarChart2, X, Info, Users, ShoppingBag, Target } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const Marketing = () => {
  const [timePeriod, setTimePeriod] = useState('Last 30 days');
  const [comparison, setComparison] = useState('No comparison');
  const [attributionModel, setAttributionModel] = useState('Last non-direct click');

  // Mock data for the marketing dashboard
// Mock data for the marketing dashboard
  const sessionsData = [
    { day: 'Mon', sessions: 0 },
    { day: 'Tue', sessions: 1 },
    { day: 'Wed', sessions: 3 },
    { day: 'Thu', sessions: 5 },
    { day: 'Fri', sessions: 4 },
    { day: 'Sat', sessions: 6 },
    { day: 'Sun', sessions: 3 }
  ];
  const marketingData = [
  {
    title: 'Online store sessions',
    value: '145',
    trend: 'up',
    change: '12%',
    chartKey: 'sessions', // add this field
    chartData: [
      { day: 'Mon', sessions: 20 },
      { day: 'Tue', sessions: 25 },
      { day: 'Wed', sessions: 18 },
      { day: 'Thu', sessions: 30 },
      { day: 'Fri', sessions: 22 },
      { day: 'Sat', sessions: 15 },
      { day: 'Sun', sessions: 15 }
    ]
  },
  {
    title: 'Online store conversion rate',
    value: '2.4%',
    trend: 'up',
    change: '0.3%',
    chartKey: 'rate',
    chartData: [
      { day: 'Mon', rate: 2.1 },
      { day: 'Tue', rate: 2.3 },
      { day: 'Wed', rate: 2.5 },
      { day: 'Thu', rate: 2.2 },
      { day: 'Fri', rate: 2.4 },
      { day: 'Sat', rate: 2.6 },
      { day: 'Sun', rate: 2.7 }
    ]
  },
  {
    title: 'Average order value',
    value: '₹1,250',
    trend: 'down',
    change: '−5%',
    chartKey: 'value',
    chartData: [
      { day: 'Mon', value: 1300 },
      { day: 'Tue', value: 1200 },
      { day: 'Wed', value: 1250 },
      { day: 'Thu', value: 1100 },
      { day: 'Fri', value: 1400 },
      { day: 'Sat', value: 1350 },
      { day: 'Sun', value: 1200 }
    ]
  },
  {
    title: 'Total sales',
    value: '₹7,850',
    trend: 'up',
    change: '8%',
    chartKey: 'sales',
    chartData: [
      { day: 'Mon', sales: 800 },
      { day: 'Tue', sales: 1200 },
      { day: 'Wed', sales: 900 },
      { day: 'Thu', sales: 1500 },
      { day: 'Fri', sales: 1100 },
      { day: 'Sat', sales: 1300 },
      { day: 'Sun', sales: 1050 }
    ]
  },
  {
    title: 'Sales attributed to marketing',
    value: '₹3,400',
    trend: 'up',
    change: '15%',
    chartKey: 'sales',
    chartData: [
      { day: 'Mon', sales: 400 },
      { day: 'Tue', sales: 500 },
      { day: 'Wed', sales: 600 },
      { day: 'Thu', sales: 550 },
      { day: 'Fri', sales: 450 },
      { day: 'Sat', sales: 500 },
      { day: 'Sun', sales: 400 }
    ]
  },
  {
    title: 'Orders attributed to marketing',
    value: '36',
    trend: 'down',
    change: '−2%',
    chartKey: 'orders',
    chartData: [
      { day: 'Mon', orders: 5 },
      { day: 'Tue', orders: 6 },
      { day: 'Wed', orders: 4 },
      { day: 'Thu', orders: 8 },
      { day: 'Fri', orders: 7 },
      { day: 'Sat', orders: 4 },
      { day: 'Sun', orders: 2 }
    ]
  }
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


  const handleTimePeriodChange = (period:any) => {
    setTimePeriod(period);
  };

  const handleComparisonChange = (comp:any) => {
    setComparison(comp);
  };

  const handleAttributionModelChange = (model:any) => {
    setAttributionModel(model);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <TrendingUp className="w-5 h-5 text-gray-500 mr-2" />
            <h1 className="text-2xl font-semibold text-gray-900">Marketing</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <select 
              value={timePeriod}
              onChange={(e) => handleTimePeriodChange(e.target.value)}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
              <option>Custom range</option>
            </select>
            
            <select 
              value={comparison}
              onChange={(e) => handleComparisonChange(e.target.value)}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>No comparison</option>
              <option>Compare to last period</option>
              <option>Compare to same period last year</option>
            </select>
            
            <select 
              value={attributionModel}
              onChange={(e) => handleAttributionModelChange(e.target.value)}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>Last non-direct click</option>
              <option>Last click</option>
              <option>First click</option>
              <option>Linear</option>
              <option>Time decay</option>
            </select>
          </div>
        </div>  


        {/*/* KPI Cards Grid Graphs  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketingData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900 truncate">{item.title}</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7S3.732 16.057 2.458 12z" />
                  </svg>
                </button>
              </div>

              {/* Value */}
              <div className="mb-4">
                <div className="text-2xl font-bold text-gray-900">{item.value}</div>
              </div>

              {/* Chart */}
              <div className="h-24 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={item.chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 10, fill: '#6b7280' }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis hide={true} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey={item.chartKey}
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
          ))}
        </div>
        

        {/* Top Marketing Channels Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium text-gray-900">Top marketing channels</h2>
            <RouterLink to="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              View report
            </RouterLink>
          </div>
          
          {/* Information Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 flex items-center justify-between">
            <div className="flex items-center">
              <Info className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm text-blue-800">
                Cost, click, and impression metrics are now available for supported marketing apps.
                <RouterLink to="#" className="text-blue-600 hover:text-blue-800 ml-1 underline">
                  Learn more
                </RouterLink>
              </span>
            </div>
            <button className="text-blue-600 hover:text-blue-800">
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {/* Channel Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Channel</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sessions <span className="ml-1">↑</span>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sales</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Conversion rate</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ROAS</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CPA</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CTR</th>
                </tr>
              </thead>
              {/* <tbody className="divide-y divide-gray-200">
                {topChannels.map((channel, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-5 h-5 bg-gray-200 rounded flex items-center justify-center mr-2">
                          <Users className="w-3 h-3 text-gray-600" />
                        </div>
                        <span className="font-medium text-gray-900">{channel.channel}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{channel.type}</td>
                    <td className="px-4 py-3 text-gray-600">{channel.sessions}</td>
                    <td className="px-4 py-3 text-gray-600">{channel.sales}</td>
                    <td className="px-4 py-3 text-gray-600">{channel.orders}</td>
                    <td className="px-4 py-3 text-gray-600">{channel.conversionRate}</td>
                    <td className="px-4 py-3 text-gray-600">{channel.roas}</td>
                    <td className="px-4 py-3 text-gray-600">{channel.cpa}</td>
                    <td className="px-4 py-3 text-gray-600">{channel.ctr}</td>
                  </tr>
                ))}
              </tbody> */}
            </table>
          </div>
        </div>

        {/* Campaign Tracking Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-medium text-gray-900">Centralize your campaign tracking</h2>
              <p className="text-gray-600 mt-1">
                Create campaigns to evaluate how marketing initiatives drive business goals. Capture online and offline touchpoints, add campaign activities from multiple marketing channels, and monitor results.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://placehold.co/200x150/3B82F6/FFFFFF?text=Folder+with+Charts" 
                alt="Campaign tracking illustration" 
                className="w-40 h-30 object-cover rounded-lg"
              />
            </div>
          </div>
          
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            Create campaign
          </button>
        </div>

        {/* Marketing Apps Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-medium text-gray-900">Generate traffic with marketing apps</h2>
              <p className="text-gray-600 mt-1">
                Grow your audience on social platforms, capture new leads with newsletter sign-ups, increase conversion with chat, and more.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://placehold.co/200x150/3B82F6/FFFFFF?text=Marketing+Apps" 
                alt="Marketing apps illustration" 
                className="w-40 h-30 object-cover rounded-lg"
              />
            </div>
          </div>
          
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            Explore marketing apps
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            Learn more about{' '}
            <RouterLink to="#" className="text-blue-600 hover:text-blue-800 underline">
              marketing campaigns
            </RouterLink>{' '}
            and how{' '}
            <RouterLink to="#" className="text-blue-600 hover:text-blue-800 underline">
              Shopify syncs report data
            </RouterLink>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Marketing;