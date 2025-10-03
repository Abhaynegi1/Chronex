import React from 'react';

const ViewSwitcher = ({ currentView, onViewChange }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex gap-2 bg-white p-1 rounded-lg shadow-sm border border-gray-200 inline-flex">
        <button
          onClick={() => onViewChange('prioritizer')}
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            currentView === 'prioritizer'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Prioritizer
        </button>
        <button
          onClick={() => onViewChange('executor')}
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            currentView === 'executor'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Executor
        </button>
      </div>
    </div>
  );
};

export default ViewSwitcher;
