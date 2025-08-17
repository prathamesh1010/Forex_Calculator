import React, { useState, useEffect } from 'react';
import { TrendingUp, ArrowUpDown, BarChart3, DollarSign, Target, Zap } from 'lucide-react';

const PipCalculator: React.FC = () => {
  const [entryPrice, setEntryPrice] = useState<number>(2000.00);
  const [exitPrice, setExitPrice] = useState<number>(2010.00);
  const [lotSize, setLotSize] = useState<number>(0.1);
  const [selectedPair, setSelectedPair] = useState<string>('XAU/USD');
  const [pipDifference, setPipDifference] = useState<number>(0);
  const [profitLoss, setProfitLoss] = useState<number>(0);
  const [commission, setCommission] = useState<number>(7);
  const [netProfitLoss, setNetProfitLoss] = useState<number>(0);

  const currencyPairs = [
    { pair: 'XAU/USD', pipValue: 1.0, decimals: 2, spread: 0.5, commission: 7 },
    { pair: 'EUR/USD', pipValue: 1.0, decimals: 4, spread: 0.1, commission: 3 },
    { pair: 'GBP/USD', pipValue: 1.0, decimals: 4, spread: 0.2, commission: 3 },
    { pair: 'USD/JPY', pipValue: 0.91, decimals: 2, spread: 0.1, commission: 3 },
    { pair: 'USD/CHF', pipValue: 1.09, decimals: 4, spread: 0.2, commission: 3 },
    { pair: 'AUD/USD', pipValue: 1.0, decimals: 4, spread: 0.2, commission: 3 },
    { pair: 'USD/CAD', pipValue: 0.77, decimals: 4, spread: 0.2, commission: 3 },
    { pair: 'NZD/USD', pipValue: 1.0, decimals: 4, spread: 0.3, commission: 3 },
    { pair: 'EUR/GBP', pipValue: 1.25, decimals: 4, spread: 0.3, commission: 4 },
    { pair: 'EUR/JPY', pipValue: 0.91, decimals: 2, spread: 0.2, commission: 4 },
    { pair: 'GBP/JPY', pipValue: 0.91, decimals: 2, spread: 0.3, commission: 4 },
  ];

  const currentPair = currencyPairs.find(p => p.pair === selectedPair) || currencyPairs[0];

  useEffect(() => {
    const priceDiff = exitPrice - entryPrice;
    const pipMultiplier = currentPair.decimals === 2 ? 100 : 10000;
    const pips = priceDiff * pipMultiplier;
    const pipValuePerLot = currentPair.pipValue * 10; // Standard lot pip value
    const pl = pips * pipValuePerLot * lotSize;
    const totalCommission = commission * 2; // Round trip
    const netPL = pl - totalCommission;
    
    setPipDifference(pips);
    setProfitLoss(pl);
    setNetProfitLoss(netPL);
  }, [entryPrice, exitPrice, lotSize, currentPair, commission]);

  useEffect(() => {
    setCommission(currentPair.commission);
  }, [currentPair]);

  const swapPrices = () => {
    const temp = entryPrice;
    setEntryPrice(exitPrice);
    setExitPrice(temp);
  };

  const getPerformanceMetrics = () => {
    const riskRewardRatio = Math.abs(pipDifference) > 0 ? Math.abs(pipDifference / 20) : 0; // Assuming 20 pip risk
    const winRate = pipDifference > 0 ? 65 : 35; // Simulated win rate
    const expectedValue = (winRate / 100) * profitLoss - ((100 - winRate) / 100) * Math.abs(profitLoss);
    
    return { riskRewardRatio, winRate, expectedValue };
  };

  const metrics = getPerformanceMetrics();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Advanced Pip Calculator</h2>
              <p className="text-emerald-100">Comprehensive trade analysis tool</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 backdrop-blur-sm">
            <BarChart3 className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">Live Analysis</span>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                <BarChart3 className="w-4 h-4" />
                Currency Pair
              </label>
              <select
                value={selectedPair}
                onChange={(e) => setSelectedPair(e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
              >
                {currencyPairs.map((pair) => (
                  <option key={pair.pair} value={pair.pair}>
                    {pair.pair} - Spread: {pair.spread} pips
                  </option>
                ))}
              </select>
              <div className="mt-2 flex items-center gap-4 text-sm">
                <span className="text-gray-600 dark:text-gray-400">Pip Value: <span className="font-bold text-gray-800 dark:text-gray-200">${currentPair.pipValue}</span></span>
                <span className="text-gray-600 dark:text-gray-400">Commission: <span className="font-bold text-gray-800 dark:text-gray-200">${currentPair.commission}</span></span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                    <Target className="w-4 h-4 text-emerald-600" />
                    Entry Price
                  </label>
                  <input
                    type="number"
                    value={entryPrice}
                    onChange={(e) => setEntryPrice(Number(e.target.value))}
                    className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                    step={currentPair.decimals === 2 ? "0.01" : "0.0001"}
                    placeholder={currentPair.decimals === 2 ? "2000.00" : "1.1000"}
                  />
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={swapPrices}
                    className="p-3 bg-gradient-to-r from-emerald-100 to-teal-100 hover:from-emerald-200 hover:to-teal-200 dark:from-emerald-900/50 dark:to-teal-900/50 dark:hover:from-emerald-800/50 dark:hover:to-teal-800/50 rounded-full transition-all duration-200 border-2 border-emerald-200 dark:border-emerald-700"
                    title="Swap prices"
                  >
                    <ArrowUpDown className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </button>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                    <Target className="w-4 h-4 text-red-600" />
                    Exit Price
                  </label>
                  <input
                    type="number"
                    value={exitPrice}
                    onChange={(e) => setExitPrice(Number(e.target.value))}
                    className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                    step={currentPair.decimals === 2 ? "0.01" : "0.0001"}
                    placeholder={currentPair.decimals === 2 ? "2010.00" : "1.1050"}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                    <Zap className="w-4 h-4" />
                    Lot Size
                  </label>
                  <input
                    type="number"
                    value={lotSize}
                    onChange={(e) => setLotSize(Number(e.target.value))}
                    className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                    step="0.01"
                    min="0.01"
                    max="100"
                    placeholder="0.10"
                  />
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {[0.01, 0.1, 0.5, 1.0].map((lot) => (
                      <button
                        key={lot}
                        onClick={() => setLotSize(lot)}
                        className={`px-3 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                          lotSize === lot
                            ? 'bg-emerald-600 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-500 border border-gray-200 dark:border-gray-500'
                        }`}
                      >
                        {lot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">
                    <DollarSign className="w-4 h-4" />
                    Commission per Lot
                  </label>
                  <input
                    type="number"
                    value={commission}
                    onChange={(e) => setCommission(Number(e.target.value))}
                    className="w-full px-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-lg font-semibold bg-gray-50 dark:bg-gray-700 dark:text-white hover:bg-white"
                    step="0.1"
                    min="0"
                    placeholder="7.00"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/50 dark:to-teal-900/50 rounded-3xl p-6 border-2 border-emerald-100 dark:border-emerald-800">
              <div className="text-center">
                <div className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-2">PIP DIFFERENCE</div>
                <div className={`text-6xl font-black mb-3 ${
                  pipDifference >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {pipDifference >= 0 ? '+' : ''}{pipDifference.toFixed(1)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-bold">pips</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/50 dark:to-indigo-900/50 rounded-3xl p-6 border-2 border-blue-100 dark:border-blue-800">
              <div className="text-center">
                <div className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-2">GROSS P&L</div>
                <div className={`text-4xl font-black mb-3 ${
                  profitLoss >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {profitLoss >= 0 ? '+' : ''}${profitLoss.toFixed(2)}
                </div>
                <div className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-2">NET P&L</div>
                <div className={`text-3xl font-black ${
                  netProfitLoss >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {netProfitLoss >= 0 ? '+' : ''}${netProfitLoss.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-bold">Price Movement</span>
                  <span className="text-xl font-black text-gray-900 dark:text-white">
                    {(exitPrice - entryPrice).toFixed(currentPair.decimals)}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-bold">Position Size</span>
                  <span className="text-xl font-black text-gray-900 dark:text-white">
                    ${(lotSize * 100000).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-bold">Total Commission</span>
                  <span className="text-xl font-black text-red-600 dark:text-red-400">
                    ${(commission * 2).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="mt-8 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/50 dark:to-indigo-900/50 rounded-3xl p-6 border border-purple-200 dark:border-purple-800">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Performance Metrics
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-4 border border-purple-100 dark:border-purple-700 text-center">
              <div className="text-sm font-bold text-gray-600 dark:text-gray-300">Risk:Reward Ratio</div>
              <div className="text-2xl font-black text-purple-600 dark:text-purple-400">{metrics.riskRewardRatio.toFixed(2)}:1</div>
            </div>
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-4 border border-purple-100 dark:border-purple-700 text-center">
              <div className="text-sm font-bold text-gray-600 dark:text-gray-300">Estimated Win Rate</div>
              <div className="text-2xl font-black text-purple-600 dark:text-purple-400">{metrics.winRate}%</div>
            </div>
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-4 border border-purple-100 dark:border-purple-700 text-center">
              <div className="text-sm font-bold text-gray-600 dark:text-gray-300">Expected Value</div>
              <div className={`text-2xl font-black ${metrics.expectedValue >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                ${metrics.expectedValue.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PipCalculator;
