import React from 'react';
import { Plus } from 'lucide-react';

const Header = ({ onNewTask }) => {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Chronex
            </h1>
            <p className="text-sm text-gray-600">Prioritize. Execute. Achieve.</p>
          </div>
          <button
            onClick={onNewTask}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            <Plus className="w-5 h-5" />
            New Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
