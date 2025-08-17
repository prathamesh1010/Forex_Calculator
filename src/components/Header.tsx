import React from 'react';
import { Calculator, BarChart3, Shield, TrendingUp, Globe } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-100 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="p-4 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl shadow-xl">
                <Calculator className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent dark:from-white dark:to-gray-300">
                ForexPro Calculator
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Advanced Trading Risk Management Suite</p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-blue-50 dark:bg-blue-900/50 rounded-xl border border-blue-100 dark:border-blue-800">
              <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div>
                <div className="text-xs font-semibold text-blue-800 dark:text-blue-200">LIVE MARKETS</div>
                <div className="text-xs text-blue-600 dark:text-blue-400">Real-time Data</div>
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/50 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">PRECISION</div>
                <div className="text-xs text-emerald-600 dark:text-emerald-400">99.9% Accuracy</div>
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-purple-50 dark:bg-purple-900/50 rounded-xl border border-purple-100 dark:border-purple-800">
              <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <div>
                <div className="text-xs font-semibold text-purple-800 dark:text-purple-200">SECURE</div>
                <div className="text-xs text-purple-600 dark:text-purple-400">Bank-grade</div>
              </div>
            </div>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
