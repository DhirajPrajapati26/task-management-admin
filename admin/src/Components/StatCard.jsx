import React from 'react';

const StatCard = ({ title, value, subtitle, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    green: 'bg-green-50 text-green-700 border-green-100',
    yellow: 'bg-amber-50 text-amber-700 border-amber-100',
    red: 'bg-red-50 text-red-700 border-red-100',
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <span
          className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${
            colorClasses[color] || colorClasses.blue
          }`}
        >
          {subtitle || 'Total'}
        </span>
      </div>
      <p className="text-3xl font-bold text-gray-800 mt-3">{value}</p>
    </div>
  );
};

export default StatCard;