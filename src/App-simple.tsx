import React from 'react';
import './styles/glass.css';

function App() {
  return (
    <div className="min-h-screen animated-bg">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 gradient-text mb-4">
              Asia-Pacific Observatory
            </h1>
            <p className="text-gray-700">
              Welcome to the new glass design!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Feature 1</h2>
              <p className="text-gray-600">
                Liquid glass design with smooth animations and elegant styling.
              </p>
            </div>

            <div className="glass-card glass-smooth">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Feature 2</h2>
              <p className="text-gray-600">
                Beautiful translucent cards with backdrop blur effects.
              </p>
            </div>

            <div className="glass-card glass-liquid">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Feature 3</h2>
              <p className="text-gray-600">
                Advanced liquid glass with enhanced visual effects.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button className="glass-button bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;