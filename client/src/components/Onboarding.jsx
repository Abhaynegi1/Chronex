import React from 'react';

const Onboarding = ({ showOnboarding, onboardingStep, onNext, onSkip }) => {
  const onboardingSteps = [
    { title: 'Welcome to Chronex!', description: 'Your intelligent task management system that helps you prioritize and execute.' },
    { title: 'This is your Prioritizer', description: 'Use the Eisenhower Matrix to decide what\'s truly important and urgent.' },
    { title: 'This is your Executor', description: 'Move prioritized tasks through your workflow: To Do → In Progress → Done.' },
    { title: 'Ready to start!', description: 'Create your first task and experience organized productivity.' }
  ];

  if (!showOnboarding) return null;

  return (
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
                onClick={onSkip}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Skip
              </button>
              <button
                onClick={onNext}
                className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
              >
                Next
              </button>
            </>
          ) : (
            <button
              onClick={onSkip}
              className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Get Started
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
