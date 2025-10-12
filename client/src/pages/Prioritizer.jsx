import React from 'react';
import TaskCard from '../components/TaskCard';

const Prioritizer = ({ tasks, onEditTask, onDeleteTask, onDragStart, onDragEnd, onDragOver, onDropQuadrant, draggedTask, quadrants }) => {
  return (
    <div className="h-full overflow-hidden">
      <div className="h-full grid grid-cols-2 gap-2 sm:gap-3">
        {quadrants.map(quadrant => (
          <div
            key={quadrant.id}
            onDragOver={onDragOver}
            onDrop={() => onDropQuadrant(quadrant.id)}
            className={`${quadrant.color} rounded-lg p-2 sm:p-3 border-2 h-full transition-all duration-300 ${
              draggedTask ? 'ring-2 ring-indigo-400 ring-offset-2 scale-[1.02] shadow-lg' : 'hover:shadow-md'
            }`}
          >
            <h3 className={`text-xs sm:text-sm font-bold mb-1 sm:mb-2 ${quadrant.textColor} transition-colors`}>
              {quadrant.label}
            </h3>
            <div className="space-y-1 sm:space-y-2 h-[calc(100%-1.5rem)] sm:h-[calc(100%-2rem)] overflow-y-auto">
              {tasks
                .filter(task => task.quadrant === quadrant.id)
                .map(task => (
                  <div 
                    key={task.id} 
                    draggable 
                    onDragStart={() => onDragStart(task)}
                    onDragEnd={onDragEnd}
                    className={`transition-all duration-300 ${
                      draggedTask?.id === task.id ? 'opacity-50 scale-95' : 'hover:scale-[1.01]'
                    }`}
                  >
                    <TaskCard 
                      task={task} 
                      onEdit={onEditTask} 
                      onDelete={onDeleteTask} 
                    />
                  </div>
                ))}
              {tasks.filter(task => task.quadrant === quadrant.id).length === 0 && (
                <div className="text-center py-2 sm:py-4">
                  <div className="w-4 h-4 sm:w-6 sm:h-6 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
                    <svg className="w-2 h-2 sm:w-3 sm:h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Prioritizer;
