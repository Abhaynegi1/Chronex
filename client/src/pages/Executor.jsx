import React from 'react';
import TaskCard from '../components/TaskCard';

const Executor = ({ 
  tasks, 
  onEditTask, 
  onDeleteTask, 
  onDragStart, 
  onDragOver, 
  onDropStatus, 
  draggedTask, 
  kanbanColumns,
  onToggleSubtask 
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 pb-8">
      <div className="grid grid-cols-3 gap-4">
        {kanbanColumns.map(column => (
          <div
            key={column.id}
            onDragOver={onDragOver}
            onDrop={() => onDropStatus(column.id)}
            className={`${column.color} rounded-xl p-6 min-h-[600px] transition-all ${
              draggedTask ? 'ring-2 ring-indigo-400 ring-offset-2' : ''
            }`}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900">
              {column.label}
              <span className="ml-2 text-sm font-normal text-gray-600">
                ({tasks.filter(task => task.status === column.id).length})
              </span>
            </h3>
            <div className="space-y-3">
              {tasks
                .filter(task => task.status === column.id)
                .map(task => (
                  <div key={task.id} draggable onDragStart={() => onDragStart(task)}>
                    <TaskCard 
                      task={task} 
                      onEdit={onEditTask} 
                      onDelete={onDeleteTask} 
                    />
                    {task.subtasks && task.subtasks.length > 0 && (
                      <div className="mt-2 ml-4 space-y-1">
                        {task.subtasks.map(subtask => (
                          <label key={subtask.id} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={subtask.completed}
                              onChange={() => onToggleSubtask(task.id, subtask.id)}
                              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className={subtask.completed ? 'line-through text-gray-400' : ''}>
                              {subtask.text}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              {tasks.filter(task => task.status === column.id).length === 0 && (
                <p className="text-sm text-gray-500 text-center py-8">
                  No tasks in this stage
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Executor;
