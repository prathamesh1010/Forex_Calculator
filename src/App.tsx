import React, { useState } from 'react';
import Header from './components/Header';
import LotSizeCalculator from './components/LotSizeCalculator';
import PipCalculator from './components/PipCalculator';
import RiskRewardCalculator from './components/RiskRewardCalculator';
import { useTheme } from './contexts/ThemeContext';

function App() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'lot-size' | 'pip-calculator' | 'risk-reward'>('lot-size');
  const [currentLotSize, setCurrentLotSize] = useState<number>(0);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-3 shadow-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setActiveTab('lot-size')}
                className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'lot-size'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-2xl shadow-blue-500/25'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                Position Size Calculator
              </button>
              <button
                onClick={() => setActiveTab('pip-calculator')}
                className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'pip-calculator'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-2xl shadow-emerald-500/25'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                Advanced Pip Calculator
              </button>
              <button
                onClick={() => setActiveTab('risk-reward')}
                className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 ${
                  activeTab === 'risk-reward'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-2xl shadow-purple-500/25'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                Risk Reward Calculator
              </button>
            </div>
          </div>
        </div>

        {/* Calculator Content */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'lot-size' && (
            <LotSizeCalculator onLotSizeChange={setCurrentLotSize} />
          )}
          {activeTab === 'pip-calculator' && (
            <PipCalculator />
          )}
          {activeTab === 'risk-reward' && (
            <RiskRewardCalculator />
          )}
        </div>

        </main>
    </div>
  );
}

export default App;
