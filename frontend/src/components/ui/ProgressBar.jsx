import React from 'react';

const ProgressBar = ({
  value,
  max = 100,
  size = 'medium',
  showLabel = false,
  labelPosition = 'inside',
  color = 'blue',
  className = ''
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  const sizeClasses = {
    small: 'h-2',
    medium: 'h-3',
    large: 'h-4'
  };

  const colorClasses = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    red: 'bg-red-600',
    yellow: 'bg-yellow-600',
    indigo: 'bg-indigo-600',
    purple: 'bg-purple-600',
    pink: 'bg-pink-600'
  };

  const label = showLabel ? `${Math.round(percentage)}%` : '';

  return (
    <div className={className}>
      {(showLabel && labelPosition === 'above') && (
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{label}</span>
        </div>
      )}
      
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div
          className={`${colorClasses[color]} rounded-full transition-all duration-300 ${sizeClasses[size]} flex items-center justify-center`}
          style={{ width: `${percentage}%` }}
        >
          {(showLabel && labelPosition === 'inside') && (
            <span className="text-xs text-white font-medium">
              {label}
            </span>
          )}
        </div>
      </div>

      {(showLabel && labelPosition === 'below') && (
        <div className="flex justify-between text-sm text-gray-600 mt-1">
          <span>Progress</span>
          <span>{label}</span>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;