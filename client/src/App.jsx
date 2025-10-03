import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Header from './components/Header';
import ViewSwitcher from './components/ViewSwitcher';
import TaskModal from './components/TaskModal';
import Onboarding from './components/Onboarding';
import Prioritizer from './pages/Prioritizer';
import Executor from './pages/Executor';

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

  const AppContent = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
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
      
      <ViewSwitcher currentView={view} onViewChange={setView} />

      {view === 'prioritizer' ? (
        <Prioritizer
          tasks={tasks}
          onEditTask={openEditModal}
          onDeleteTask={deleteTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDropQuadrant={handleDropQuadrant}
          draggedTask={draggedTask}
          quadrants={quadrants}
        />
      ) : (
        <Executor
          tasks={tasks}
          onEditTask={openEditModal}
          onDeleteTask={deleteTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDropStatus={handleDropStatus}
          draggedTask={draggedTask}
          kanbanColumns={kanbanColumns}
          onToggleSubtask={toggleSubtaskComplete}
        />
      )}
    </div>
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<AppContent />} />
        <Route path="/prioritizer" element={<AppContent />} />
        <Route path="/executor" element={<AppContent />} />
      </Routes>
    </Router>
  );
};

export default ChronexApp;