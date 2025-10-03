import React from 'react';
import { Clock, CheckSquare, GripVertical } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const completedSubtasks = task.subtasks?.filter(st => st.completed).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-all cursor-move group">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-medium text-gray-900 mb-1">{task.title}</h4>
          {task.description && (
            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
          )}
        </div>
        <GripVertical className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="flex flex-wrap gap-2 mb-2">
        {task.deadline && (
          <span className="text-xs px-2 py-1 rounded bg-orange-100 text-orange-700 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {new Date(task.deadline).toLocaleDateString()}
          </span>
        )}
        {task.tags?.map((tag, i) => (
          <span key={i} className="text-xs px-2 py-1 rounded bg-purple-100 text-purple-700">
            {tag}
          </span>
        ))}
      </div>

      {totalSubtasks > 0 && (
        <div className="text-xs text-gray-600 mb-2 flex items-center gap-1">
          <CheckSquare className="w-3 h-3" />
          {completedSubtasks}/{totalSubtasks} subtasks
        </div>
      )}

      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
        <button
          onClick={() => onEdit(task)}
          className="text-xs px-3 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs px-3 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
