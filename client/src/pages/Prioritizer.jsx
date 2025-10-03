import React from 'react';
import TaskCard from '../components/TaskCard';

const Prioritizer = ({ tasks, onEditTask, onDeleteTask, onDragStart, onDragOver, onDropQuadrant, draggedTask, quadrants }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 pb-8">
      <div className="grid grid-cols-2 gap-4">
        {quadrants.map(quadrant => (
          <div
            key={quadrant.id}
            onDragOver={onDragOver}
            onDrop={() => onDropQuadrant(quadrant.id)}
            className={`${quadrant.color} rounded-xl p-6 border-2 min-h-[400px] transition-all ${
              draggedTask ? 'ring-2 ring-indigo-400 ring-offset-2' : ''
            }`}
          >
            <h3 className={`text-lg font-bold mb-4 ${quadrant.textColor}`}>
              {quadrant.label}
            </h3>
            <div className="space-y-3">
              {tasks
                .filter(task => task.quadrant === quadrant.id)
                .map(task => (
                  <div key={task.id} draggable onDragStart={() => onDragStart(task)}>
                    <TaskCard 
                      task={task} 
                      onEdit={onEditTask} 
                      onDelete={onDeleteTask} 
                    />
                  </div>
                ))}
              {tasks.filter(task => task.quadrant === quadrant.id).length === 0 && (
                <p className="text-sm text-gray-500 text-center py-8">
                  Drag tasks here or create a new one
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Prioritizer;
