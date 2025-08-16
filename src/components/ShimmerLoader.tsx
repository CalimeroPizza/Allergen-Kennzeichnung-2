import React from 'react';

const ShimmerLoader: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Shimmer */}
      <div className="space-y-3">
        <div className="h-6 bg-gray-200 rounded-lg w-1/3"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>

      {/* Allergen Cards Shimmer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="border-2 border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-gray-200 rounded-full flex-shrink-0"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additives Shimmer */}
      <div className="space-y-3">
        <div className="h-6 bg-gray-200 rounded-lg w-1/4"></div>
        <div className="flex flex-wrap gap-2">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="h-8 bg-gray-200 rounded-full w-20"></div>
          ))}
        </div>
      </div>

      {/* Properties Shimmer */}
      <div className="space-y-3">
        <div className="h-6 bg-gray-200 rounded-lg w-1/4"></div>
        <div className="flex flex-wrap gap-3">
          {[...Array(2)].map((_, index) => (
            <div key={index} className="h-8 bg-gray-200 rounded-full w-24"></div>
          ))}
        </div>
      </div>

      {/* Warning Box Shimmer */}
      <div className="bg-gray-100 border-l-4 border-gray-300 p-4 rounded-r-xl">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-4/5"></div>
        </div>
      </div>
    </div>
  );
};

export default ShimmerLoader;