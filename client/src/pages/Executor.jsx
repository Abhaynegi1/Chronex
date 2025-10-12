import React from 'react';
import TaskCard from '../components/TaskCard';

const Executor = ({ 
  tasks, 
  onEditTask, 
  onDeleteTask, 
  onDragStart, 
  onDragEnd,
  onDragOver, 
  onDropStatus, 
  draggedTask, 
  kanbanColumns,
  onToggleSubtask 
}) => {
  return (
    <div className="h-full overflow-hidden">
      <div className="h-full grid grid-cols-3 gap-2 sm:gap-3">
        {kanbanColumns.map(column => (
          <div
            key={column.id}
            onDragOver={onDragOver}
            onDrop={() => onDropStatus(column.id)}
            className={`${column.color} rounded-lg p-2 sm:p-3 h-full transition-all duration-300 ${
              draggedTask ? 'ring-2 ring-indigo-400 ring-offset-2 scale-[1.02] shadow-lg' : 'hover:shadow-md'
            }`}
          >
            <h3 className="text-xs sm:text-sm font-bold mb-1 sm:mb-2 text-gray-900 transition-colors">
              {column.label}
              <span className="ml-1 text-xs font-normal text-gray-600 bg-white/50 px-1 sm:px-2 py-0.5 sm:py-1 rounded-full">
                {tasks.filter(task => task.status === column.id).length}
              </span>
            </h3>
            <div className="space-y-1 sm:space-y-2 h-[calc(100%-1.5rem)] sm:h-[calc(100%-2rem)] overflow-y-auto">
              {tasks
                .filter(task => task.status === column.id)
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
                    {task.subtasks && task.subtasks.length > 0 && (
                      <div className="mt-1 sm:mt-2 ml-1 sm:ml-2 space-y-1 bg-white/50 rounded-lg p-1 sm:p-2">
                        {task.subtasks.map(subtask => (
                          <label key={subtask.id} className="flex items-center gap-1 sm:gap-2 text-xs text-gray-600 cursor-pointer hover:text-gray-800 transition-colors">
                            <input
                              type="checkbox"
                              checked={subtask.completed}
                              onChange={() => onToggleSubtask(task.id, subtask.id)}
                              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 transition-all hover:scale-110"
                            />
                            <span className={`transition-all duration-200 ${subtask.completed ? 'line-through text-gray-400' : ''}`}>
                              {subtask.text}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              {tasks.filter(task => task.status === column.id).length === 0 && (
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

export default Executor;
