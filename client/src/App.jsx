import React, { useState } from 'react';
import Header from './components/Header';
import TaskModal from './components/TaskModal';
import Onboarding from './components/Onboarding';
import Prioritizer from './pages/Prioritizer';
import Executor from './pages/Executor';

const ChronexApp = () => {
  const [tasks, setTasks] = useState([]);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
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
    // Add visual feedback for drag start
    document.body.style.cursor = 'grabbing';
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
    document.body.style.cursor = 'default';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDropQuadrant = (quadrant) => {
    if (draggedTask) {
      // Add smooth transition effect
      setTimeout(() => {
        moveTaskToQuadrant(draggedTask.id, quadrant);
        setDraggedTask(null);
      }, 100);
    }
  };

  const handleDropStatus = (status) => {
    if (draggedTask) {
      // Add smooth transition effect
      setTimeout(() => {
        moveTaskToStatus(draggedTask.id, status);
        setDraggedTask(null);
      }, 100);
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setNewTask({ ...task });
    setShowTaskModal(true);
  };

  const closeModal = () => {
    setShowTaskModal(false);
    setEditingTask(null);
    resetTaskForm();
  };

  const handleOnboardingNext = () => {
    setOnboardingStep(onboardingStep + 1);
  };

  const handleOnboardingSkip = () => {
    setShowOnboarding(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 zoom-responsive container-responsive">
      <Onboarding 
        showOnboarding={showOnboarding}
        onboardingStep={onboardingStep}
        onNext={handleOnboardingNext}
        onSkip={handleOnboardingSkip}
      />

      <TaskModal
        showModal={showTaskModal}
        onClose={closeModal}
        newTask={newTask}
        setNewTask={setNewTask}
        editingTask={editingTask}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        quadrants={quadrants}
        addSubtask={addSubtask}
        updateSubtask={updateSubtask}
        deleteSubtask={deleteSubtask}
      />

      <Header onNewTask={() => setShowTaskModal(true)} />
      
      <div className="min-h-[calc(100vh-80px)] w-full">
        <div className="min-h-[calc(100vh-100px)] grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-4 w-full px-2 sm:px-4 py-2 sm:py-4">
          {/* Prioritizer Section */}
          <div className="min-h-[500px] lg:min-h-[600px] flex flex-col">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-red-100 rounded-lg flex items-center justify-center transition-transform hover:scale-110">
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Prioritizer</h2>
            </div>
            <div className="flex-1 overflow-hidden">
              <Prioritizer
                tasks={tasks}
                onEditTask={openEditModal}
                onDeleteTask={deleteTask}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragOver={handleDragOver}
                onDropQuadrant={handleDropQuadrant}
                draggedTask={draggedTask}
                quadrants={quadrants}
              />
            </div>
          </div>

          {/* Executor Section */}
          <div className="min-h-[500px] lg:min-h-[600px] flex flex-col">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 rounded-lg flex items-center justify-center transition-transform hover:scale-110">
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Executor</h2>
            </div>
            <div className="flex-1 overflow-hidden">
              <Executor
                tasks={tasks}
                onEditTask={openEditModal}
                onDeleteTask={deleteTask}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragOver={handleDragOver}
                onDropStatus={handleDropStatus}
                draggedTask={draggedTask}
                kanbanColumns={kanbanColumns}
                onToggleSubtask={toggleSubtaskComplete}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

};

export default ChronexApp;