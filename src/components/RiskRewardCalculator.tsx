import React, { useState, useMemo } from 'react';
import { Target, TrendingUp, TrendingDown, HelpCircle, AlertTriangle } from 'lucide-react';

const RiskRewardCalculator: React.FC = () => {
  const [profitTarget, setProfitTarget] = useState<number>(100);
  const [stopLoss, setStopLoss] = useState<number>(50);

  const riskRewardRatio = useMemo(() => {
    if (stopLoss > 0) {
      return profitTarget / stopLoss;
    }
    return 0;
  }, [profitTarget, stopLoss]);

  const getRatioColor = (ratio: number) => {
    if (ratio < 1) return 'text-red-600 dark:text-red-400';
    if (ratio < 2) return 'text-amber-600 dark:text-amber-400';
    return 'text-emerald-600 dark:text-emerald-400';
  };

  const getRatioLabel = (ratio: number) => {
    if (ratio < 1) return 'Poor';
    if (ratio < 2) return 'Average';
    if (ratio < 3) return 'Good';
    return 'Excellent';
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Risk Reward Calculator</h2>
              <p className="text-purple-100">Assess the potential of your trades</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                Profit Target (Pips)
              </label>
              <input
                type="number"
                value={profitTarget}
                onChange={(e) => setProfitTarget(Number(e.target.value))}
                className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                placeholder="100"
                min="1"
              />
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                <TrendingDown className="w-4 h-4 text-red-500" />
                Stop Loss (Pips)
              </label>
              <input
                type="number"
                value={stopLoss}
                onChange={(e) => setStopLoss(Number(e.target.value))}
                className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                placeholder="50"
                min="1"
              />
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/50 dark:to-pink-900/50 rounded-3xl p-6 border-2 border-purple-100 dark:border-purple-800">
              <div className="text-center">
                <div className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-2">RISK REWARD RATIO</div>
                <div className={`text-6xl font-black mb-3 ${getRatioColor(riskRewardRatio)}`}>
                  {riskRewardRatio.toFixed(2)}:1
                </div>
                <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold ${
                  riskRewardRatio < 1 ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' :
                  riskRewardRatio < 2 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' :
                  'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                }`}>
                  {getRatioLabel(riskRewardRatio)}
                </div>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A ratio of <span className="font-bold">{riskRewardRatio.toFixed(2)}:1</span> means for every $1 you risk, you stand to gain <span className="font-bold">${riskRewardRatio.toFixed(2)}</span>.
              </p>
            </div>
            {riskRewardRatio < 1 && (
              <div className="bg-red-50 dark:bg-red-900/50 border-2 border-red-200 dark:border-red-800 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-red-800 dark:text-red-200">NEGATIVE RISK REWARD</div>
                    <div className="text-sm text-red-700 dark:text-red-300 mt-1">
                      This trade setup has a poor risk-reward ratio. Consider adjusting your profit target or stop loss.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskRewardCalculator;
