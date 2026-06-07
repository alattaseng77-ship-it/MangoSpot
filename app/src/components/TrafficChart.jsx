import React from 'react';
import { Activity } from 'lucide-react';

const TrafficChart = ({ title, type, value, unit }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center">
          <Activity size={16} className="mr-2 text-primary" />
          {title}
        </h3>
        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-mono">
          Live
        </span>
      </div>
      <div className="flex flex-col items-center justify-center py-6">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        <p className="text-xs text-gray-500 uppercase tracking-wider">{unit}</p>
      </div>
      {/* Visual representation of traffic placeholder */}
      <div className="h-16 w-full flex items-end space-x-1 px-2">
         {[...Array(20)].map((_, i) => (
           <div
            key={i}
            className="flex-1 bg-primary bg-opacity-20 rounded-t-sm transition-all duration-300"
            style={{ height: `${Math.random() * 100}%` }}
           ></div>
         ))}
      </div>
    </div>
  );
};

export default TrafficChart;
