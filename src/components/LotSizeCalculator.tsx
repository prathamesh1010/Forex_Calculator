import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, Target, AlertCircle, TrendingUp, Shield, Zap, Info } from 'lucide-react';

interface LotSizeCalculatorProps {
  onLotSizeChange: (lotSize: number) => void;
}

const LotSizeCalculator: React.FC<LotSizeCalculatorProps> = ({ onLotSizeChange }) => {
  const [accountBalance, setAccountBalance] = useState<number>(10000);
  const [riskPercentage, setRiskPercentage] = useState<number>(2);
  const [riskPips, setRiskPips] = useState<number>(20);
  const [selectedPair, setSelectedPair] = useState<string>('XAU/USD');
  const [calculatedLotSize, setCalculatedLotSize] = useState<number>(0);
  const [riskAmount, setRiskAmount] = useState<number>(0);
  const [leverage, setLeverage] = useState<number>(100);
  const [marginRequired, setMarginRequired] = useState<number>(0);

  // Currency pairs with their pip values for 1 standard lot - XAU/USD first
  const currencyPairs = [
    { pair: 'XAU/USD', pipValue: 1.0, spread: 0.5, volatility: 'High', decimals: 2 },
    { pair: 'EUR/USD', pipValue: 1.0, spread: 0.1, volatility: 'Low', decimals: 4 },
    { pair: 'GBP/USD', pipValue: 1.0, spread: 0.2, volatility: 'Medium', decimals: 4 },
    { pair: 'USD/JPY', pipValue: 0.91, spread: 0.1, volatility: 'Low', decimals: 2 },
    { pair: 'USD/CHF', pipValue: 1.09, spread: 0.2, volatility: 'Medium', decimals: 4 },
    { pair: 'AUD/USD', pipValue: 1.0, spread: 0.2, volatility: 'Medium', decimals: 4 },
    { pair: 'USD/CAD', pipValue: 0.77, spread: 0.2, volatility: 'Medium', decimals: 4 },
    { pair: 'NZD/USD', pipValue: 1.0, spread: 0.3, volatility: 'Medium', decimals: 4 },
    { pair: 'EUR/GBP', pipValue: 1.25, spread: 0.3, volatility: 'Medium', decimals: 4 },
    { pair: 'EUR/JPY', pipValue: 0.91, spread: 0.2, volatility: 'High', decimals: 2 },
    { pair: 'GBP/JPY', pipValue: 0.91, spread: 0.3, volatility: 'High', decimals: 2 },
  ];

  const leverageOptions = [50, 100, 200, 500, 1000];

  const currentPair = currencyPairs.find(p => p.pair === selectedPair) || currencyPairs[0];

  useEffect(() => {
    const risk = (accountBalance * riskPercentage) / 100;
    const pipValuePerLot = currentPair.pipValue * 10; // Standard lot pip value
    const lotSize = risk / (riskPips * pipValuePerLot);
    const margin = (lotSize * 100000) / leverage;
    
    setRiskAmount(risk);
    setMarginRequired(margin);
    const finalLotSize = Math.max(0.01, Math.min(1, lotSize));
    setCalculatedLotSize(finalLotSize);
    onLotSizeChange(finalLotSize);
  }, [accountBalance, riskPercentage, riskPips, currentPair.pipValue, leverage, onLotSizeChange]);

  const getLotSizeColor = (lotSize: number) => {
    if (lotSize <= 0.1) return 'text-emerald-600 dark:text-emerald-400';
    if (lotSize <= 0.5) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getLotSizeLabel = (lotSize: number) => {
    if (lotSize <= 0.1) return 'Conservative';
    if (lotSize <= 0.5) return 'Moderate';
    return 'Aggressive';
  };

  const getRiskReward = (riskPips: number) => {
    const commonRRRatios = [1, 1.5, 2, 3];
    return commonRRRatios.map(ratio => ({
      ratio,
      targetPips: riskPips * ratio,
      profit: riskAmount * ratio
    }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Position Size Calculator</h2>
              <p className="text-blue-100">Professional risk management tool</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 backdrop-blur-sm">
            <Shield className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">Risk Protected</span>
          </div>
        </div>
      </div>
      
      <div className="p-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                  <DollarSign className="w-4 h-4" />
                  Account Balance
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={accountBalance}
                    onChange={(e) => setAccountBalance(Number(e.target.value))}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                    placeholder="10,000"
                    min="100"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                  <Target className="w-4 h-4" />
                  Risk Percentage
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={riskPercentage}
                    onChange={(e) => setRiskPercentage(Number(e.target.value))}
                    className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                    placeholder="2"
                    min="0.1"
                    max="10"
                    step="0.1"
                  />
                  <span className="absolute right-4 top-4 text-gray-500 font-bold">%</span>
                </div>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 5].map((risk) => (
                    <button
                      key={risk}
                      onClick={() => setRiskPercentage(risk)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all duration-200 ${
                        riskPercentage === risk
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-500'
                      }`}
                    >
                      {risk}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                  <TrendingUp className="w-4 h-4" />
                  Stop Loss (Pips)
                </label>
                <input
                  type="number"
                  value={riskPips}
                  onChange={(e) => setRiskPips(Number(e.target.value))}
                  className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                  placeholder="20"
                  min="1"
                  max="500"
                />
                <div className="flex gap-2 mt-2">
                  {[10, 20, 50, 100].map((pips) => (
                    <button
                      key={pips}
                      onClick={() => setRiskPips(pips)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all duration-200 ${
                        riskPips === pips
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-500'
                      }`}
                    >
                      {pips}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                  <Zap className="w-4 h-4" />
                  Leverage
                </label>
                <select
                  value={leverage}
                  onChange={(e) => setLeverage(Number(e.target.value))}
                  className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                >
                  {leverageOptions.map((lev) => (
                    <option key={lev} value={lev}>1:{lev}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                <Info className="w-4 h-4" />
                Currency Pair
              </label>
              <select
                value={selectedPair}
                onChange={(e) => setSelectedPair(e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
              >
                {currencyPairs.map((pair) => (
                  <option key={pair.pair} value={pair.pair}>
                    {pair.pair} - Spread: {pair.spread} pips - {pair.volatility} Vol
                  </option>
                ))}
              </select>
              <div className="mt-2 flex items-center gap-4 text-sm">
                <span className="text-gray-600 dark:text-gray-400">Pip Value: <span className="font-bold text-gray-800 dark:text-gray-200">${currentPair.pipValue}</span></span>
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                  currentPair.volatility === 'Low' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                  currentPair.volatility === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' :
                  'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                }`}>
                  {currentPair.volatility} Volatility
                </span>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/50 dark:to-indigo-900/50 rounded-3xl p-6 border-2 border-blue-100 dark:border-blue-800">
              <div className="text-center">
                <div className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-2">RECOMMENDED LOT SIZE</div>
                <div className={`text-6xl font-black mb-3 ${getLotSizeColor(calculatedLotSize)}`}>
                  {calculatedLotSize.toFixed(2)}
                </div>
                <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold ${
                  calculatedLotSize <= 0.1 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' :
                  calculatedLotSize <= 0.5 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' :
                  'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                }`}>
                  {getLotSizeLabel(calculatedLotSize)} Risk Profile
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-bold">Risk Amount</span>
                  <span className="text-2xl font-black text-red-600 dark:text-red-400">
                    ${riskAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-bold">Margin Required</span>
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                    ${marginRequired.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-bold">Position Value</span>
                  <span className="text-2xl font-black text-gray-900 dark:text-white">
                    ${(calculatedLotSize * 100000).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-bold">P&L per Pip</span>
                  <span className="text-2xl font-black text-purple-600 dark:text-purple-400">
                    ${(calculatedLotSize * currentPair.pipValue * 10).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {calculatedLotSize >= 0.5 && (
              <div className="bg-red-50 dark:bg-red-900/50 border-2 border-red-200 dark:border-red-800 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-red-800 dark:text-red-200">HIGH RISK WARNING</div>
                    <div className="text-sm text-red-700 dark:text-red-300 mt-1">
                      Consider reducing risk percentage or increasing stop loss distance for better risk management.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Risk-Reward Analysis */}
        <div className="mt-8 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/50 dark:to-teal-900/50 rounded-3xl p-6 border border-emerald-200 dark:border-emerald-800">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            Risk-Reward Analysis
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            {getRiskReward(riskPips).map((rr) => (
              <div key={rr.ratio} className="bg-white dark:bg-gray-700 rounded-2xl p-4 border border-emerald-100 dark:border-emerald-700 text-center">
                <div className="text-sm font-bold text-gray-600 dark:text-gray-300">R:R {rr.ratio}:1</div>
                <div className="text-lg font-black text-emerald-600 dark:text-emerald-400">{rr.targetPips} pips</div>
                <div className="text-sm font-bold text-gray-900 dark:text-white">+${rr.profit.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LotSizeCalculator;