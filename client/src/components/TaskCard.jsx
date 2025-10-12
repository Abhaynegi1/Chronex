import React from 'react';
import { Clock, CheckSquare, GripVertical } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const completedSubtasks = task.subtasks?.filter(st => st.completed).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;

  return (
    <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm border border-gray-200 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-move group transform-gpu">
      <div className="flex items-start justify-between mb-1">
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 mb-1 text-xs sm:text-sm truncate">{task.title}</h4>
          {task.description && (
            <p className="text-xs text-gray-600 mb-1 line-clamp-1">{task.description}</p>
          )}
        </div>
        <GripVertical className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0 ml-1" />
      </div>

      <div className="flex flex-wrap gap-1 mb-1">
        {task.deadline && (
          <span className="text-xs px-1 py-0.5 rounded bg-orange-100 text-orange-700 flex items-center gap-1 transition-colors hover:bg-orange-200">
            <Clock className="w-2 h-2" />
            <span className="text-xs">{new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </span>
        )}
        {task.tags?.slice(0, 1).map((tag, i) => (
          <span key={i} className="text-xs px-1 py-0.5 rounded bg-purple-100 text-purple-700 transition-colors hover:bg-purple-200">
            {tag}
          </span>
        ))}
        {task.tags?.length > 1 && (
          <span className="text-xs px-1 py-0.5 rounded bg-gray-100 text-gray-600">
            +{task.tags.length - 1}
          </span>
        )}
      </div>

      {totalSubtasks > 0 && (
        <div className="text-xs text-gray-600 mb-1 flex items-center gap-1">
          <CheckSquare className="w-2 h-2" />
          <span>{completedSubtasks}/{totalSubtasks}</span>
        </div>
      )}

      <div className="flex gap-1 mt-2 pt-2 border-t border-gray-100">
        <button
          onClick={() => onEdit(task)}
          className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all duration-200 hover:scale-105 flex-1"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-all duration-200 hover:scale-105 flex-1"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
