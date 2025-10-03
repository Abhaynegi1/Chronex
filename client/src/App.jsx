import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Tag, Clock, CheckSquare, X, ChevronDown, ChevronRight, Paperclip, Trash2, GripVertical } from 'lucide-react';

const ChronexApp = () => {
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState('prioritizer');
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [editingTask, setEditingTask] = useState(null);
  const [draggedTask, setDraggedTask] = useState(null);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    deadline: '',
    tags: [],
    priority: 'medium',
    subtasks: [],
    quadrant: 'not-urgent-important',
    status: 'todo'
  });

  const quadrants = [
    { id: 'urgent-important', label: 'Urgent & Important', color: 'bg-red-50 border-red-200', textColor: 'text-red-700' },
    { id: 'not-urgent-important', label: 'Not Urgent but Important', color: 'bg-blue-50 border-blue-200', textColor: 'text-blue-700' },
    { id: 'urgent-not-important', label: 'Urgent but Not Important', color: 'bg-yellow-50 border-yellow-200', textColor: 'text-yellow-700' },
    { id: 'not-urgent-not-important', label: 'Not Urgent & Not Important', color: 'bg-gray-50 border-gray-200', textColor: 'text-gray-700' }
  ];

  const kanbanColumns = [
    { id: 'todo', label: 'To Do', color: 'bg-slate-100' },
    { id: 'in-progress', label: 'In Progress', color: 'bg-blue-100' },
    { id: 'done', label: 'Done', color: 'bg-green-100' }
  ];

  const onboardingSteps = [
    { title: 'Welcome to Chronex!', description: 'Your intelligent task management system that helps you prioritize and execute.' },
    { title: 'This is your Prioritizer', description: 'Use the Eisenhower Matrix to decide what\'s truly important and urgent.' },
    { title: 'This is your Executor', description: 'Move prioritized tasks through your workflow: To Do → In Progress → Done.' },
    { title: 'Ready to start!', description: 'Create your first task and experience organized productivity.' }
  ];

  const handleCreateTask = () => {
    if (!newTask.title.trim()) return;

    const task = {
      id: Date.now(),
      ...newTask,
      createdAt: new Date().toISOString()
    };

    setTasks([...tasks, task]);
    resetTaskForm();
    setShowTaskModal(false);
  };

  const handleUpdateTask = () => {
    if (!newTask.title.trim()) return;

    setTasks(tasks.map(t => t.id === editingTask.id ? { ...newTask, id: editingTask.id } : t));
    resetTaskForm();
    setShowTaskModal(false);
    setEditingTask(null);
  };

  const resetTaskForm = () => {
    setNewTask({
      title: '',
      description: '',
      deadline: '',
      tags: [],
      priority: 'medium',
      subtasks: [],
      quadrant: 'not-urgent-important',
      status: 'todo'
    });
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const addSubtask = () => {
    setNewTask({
      ...newTask,
      subtasks: [...newTask.subtasks, { id: Date.now(), text: '', completed: false }]
    });
  };

  const updateSubtask = (subtaskId, text) => {
    setNewTask({
      ...newTask,
      subtasks: newTask.subtasks.map(st => 
        st.id === subtaskId ? { ...st, text } : st
      )
    });
  };

  const deleteSubtask = (subtaskId) => {
    setNewTask({
      ...newTask,
      subtasks: newTask.subtasks.filter(st => st.id !== subtaskId)
    });
  };

  const toggleSubtaskComplete = (taskId, subtaskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: task.subtasks.map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          )
        };
      }
      return task;
    }));
  };

  const moveTaskToQuadrant = (taskId, quadrant) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, quadrant } : t));
  };

  const moveTaskToStatus = (taskId, status) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status } : t));
  };

  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDropQuadrant = (quadrant) => {
    if (draggedTask) {
      moveTaskToQuadrant(draggedTask.id, quadrant);
      setDraggedTask(null);
    }
  };

  const handleDropStatus = (status) => {
    if (draggedTask) {
      moveTaskToStatus(draggedTask.id, status);
      setDraggedTask(null);
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setNewTask({ ...task });
    setShowTaskModal(true);
  };

  const TaskCard = ({ task }) => {
    const completedSubtasks = task.subtasks?.filter(st => st.completed).length || 0;
    const totalSubtasks = task.subtasks?.length || 0;

    return (
      <div
        draggable
        onDragStart={() => handleDragStart(task)}
        className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-all cursor-move group"
      >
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
            onClick={() => openEditModal(task)}
            className="text-xs px-3 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => deleteTask(task.id)}
            className="text-xs px-3 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Onboarding */}
      {showOnboarding && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">{onboardingStep + 1}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {onboardingSteps[onboardingStep].title}
              </h2>
              <p className="text-gray-600">
                {onboardingSteps[onboardingStep].description}
              </p>
            </div>
            <div className="flex gap-3">
              {onboardingStep < onboardingSteps.length - 1 ? (
                <>
                  <button
                    onClick={() => setShowOnboarding(false)}
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Skip
                  </button>
                  <button
                    onClick={() => setOnboardingStep(onboardingStep + 1)}
                    className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                  >
                    Next
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowOnboarding(false)}
                  className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full my-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingTask ? 'Edit Task' : 'Create New Task'}
              </h2>
              <button
                onClick={() => {
                  setShowTaskModal(false);
                  setEditingTask(null);
                  resetTaskForm();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter task title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows="3"
                  placeholder="Add details about your task"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Deadline</label>
                  <input
                    type="date"
                    value={newTask.deadline}
                    onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quadrant</label>
                  <select
                    value={newTask.quadrant}
                    onChange={(e) => setNewTask({ ...newTask, quadrant: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    {quadrants.map(q => (
                      <option key={q.id} value={q.id}>{q.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={newTask.tags.join(', ')}
                  onChange={(e) => setNewTask({ ...newTask, tags: e.target.value.split(',').map(t => t.trim()).filter(t => t) })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="work, personal, urgent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subtasks</label>
                <div className="space-y-2">
                  {newTask.subtasks.map((subtask, index) => (
                    <div key={subtask.id} className="flex gap-2">
                      <input
                        type="text"
                        value={subtask.text}
                        onChange={(e) => updateSubtask(subtask.id, e.target.value)}
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder={`Subtask ${index + 1}`}
                      />
                      <button
                        onClick={() => deleteSubtask(subtask.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addSubtask}
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    + Add Subtask
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowTaskModal(false);
                  setEditingTask(null);
                  resetTaskForm();
                }}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={editingTask ? handleUpdateTask : handleCreateTask}
                className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
              >
                {editingTask ? 'Update Task' : 'Create Task'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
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
              onClick={() => setShowTaskModal(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              <Plus className="w-5 h-5" />
              New Task
            </button>
          </div>
        </div>
      </div>

      {/* View Switcher */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 bg-white p-1 rounded-lg shadow-sm border border-gray-200 inline-flex">
          <button
            onClick={() => setView('prioritizer')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              view === 'prioritizer'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Prioritizer
          </button>
          <button
            onClick={() => setView('executor')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              view === 'executor'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Executor
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        {view === 'prioritizer' ? (
          <div className="grid grid-cols-2 gap-4">
            {quadrants.map(quadrant => (
              <div
                key={quadrant.id}
                onDragOver={handleDragOver}
                onDrop={() => handleDropQuadrant(quadrant.id)}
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
                      <TaskCard key={task.id} task={task} />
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
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {kanbanColumns.map(column => (
              <div
                key={column.id}
                onDragOver={handleDragOver}
                onDrop={() => handleDropStatus(column.id)}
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
                      <div key={task.id}>
                        <TaskCard task={task} showQuadrant />
                        {task.subtasks && task.subtasks.length > 0 && (
                          <div className="mt-2 ml-4 space-y-1">
                            {task.subtasks.map(subtask => (
                              <label key={subtask.id} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={subtask.completed}
                                  onChange={() => toggleSubtaskComplete(task.id, subtask.id)}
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
        )}
      </div>
    </div>
  );
};

export default ChronexApp;