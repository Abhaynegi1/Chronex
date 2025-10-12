import React from 'react';
import { Plus } from 'lucide-react';

const Header = ({ onNewTask }) => {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-30 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex-shrink-0">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Chronex
            </h1>
            <p className="text-xs sm:text-sm text-gray-600">Prioritize. Execute. Achieve.</p>
          </div>
          <button
            onClick={onNewTask}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex-shrink-0"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">New Task</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
