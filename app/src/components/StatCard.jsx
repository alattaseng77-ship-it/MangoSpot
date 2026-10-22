import React from 'react';

const StatCard = ({ title, value, icon: Icon, color, subtitle }) => {
  const colors = {
    green: 'text-green-500 bg-green-50',
    blue: 'text-blue-500 bg-blue-50',
    orange: 'text-orange-500 bg-orange-50',
    red: 'text-red-500 bg-red-50',
    primary: 'text-primary bg-blue-50',
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
      <div className={`p-3 rounded-lg mr-4 ${colors[color] || colors.primary}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="flex items-baseline">
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <span className="ml-2 text-xs text-gray-400">{subtitle}</span>}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
