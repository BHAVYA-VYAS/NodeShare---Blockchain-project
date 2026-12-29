import React, { useState } from 'react';
import { Calculator, ArrowRight, Zap, TrendingDown, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ComputeCalculator() {
  const [hardware, setHardware] = useState('rtx4090');
  const [hoursPerDay, setHoursPerDay] = useState(8);
  const [durationDays, setDurationDays] = useState(30);

  const presets = {
    rtx4090: { name: 'NVIDIA RTX 4090 (24GB)', rate: 0.45, awsRate: 2.10, tflops: 82.6 },
    a100: { name: 'NVIDIA A100 (80GB SXM4)', rate: 1.85, awsRate: 5.40, tflops: 312.0 },
    h100: { name: 'NVIDIA H100 (80GB SXM5)', rate: 2.90, awsRate: 9.80, tflops: 989.0 },
    cpu64: { name: 'AMD Threadripper 64-Core', rate: 0.95, awsRate: 3.80, tflops: 48.0 },
  };

  const current = presets[hardware];
  const totalHours = hoursPerDay * durationDays;
  const nodeShareCost = (totalHours * current.rate).toFixed(2);
  const awsCost = (totalHours * current.awsRate).toFixed(2);
  const savings = (awsCost - nodeShareCost).toFixed(2);
  const savingsPct = Math.round(((awsCost - nodeShareCost) / awsCost) * 100);

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/20 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Compute Cost & Savings Estimator</h3>
          <p className="text-xs text-slate-400">See how much you save using NodeShare P2P cloud vs AWS EC2</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Controls */}
        <div className="space-y-5">
          {/* Hardware Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Select Compute Hardware
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(presets).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setHardware(key)}
                  className={`p-3 rounded-xl text-left border transition-all text-xs font-medium ${
                    hardware === key
                      ? 'bg-gradient-to-r from-blue-600/40 to-purple-600/40 border-purple-500 text-white shadow-glow-purple'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="font-bold text-white truncate">{presets[key].name}</div>
                  <div className="text-[11px] text-purple-300 mt-1 font-mono">${presets[key].rate}/hr</div>
                </button>
              ))}
            </div>
          </div>

          {/* Hours per Day Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-300">Daily Runtime</span>
              <span className="text-purple-400 font-mono">{hoursPerDay} Hours / Day</span>
            </div>
            <input
              type="range"
              min="1"
              max="24"
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          {/* Duration Days Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-300">Duration</span>
              <span className="text-purple-400 font-mono">{durationDays} Days</span>
            </div>
            <input
              type="range"
              min="1"
              max="90"
              value={durationDays}
              onChange={(e) => setDurationDays(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>
        </div>

        {/* Comparison Result Box */}
        <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-5 bg-gradient-to-b from-white/5 to-purple-950/20">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs text-slate-400 uppercase font-mono">Total Estimated Hours</span>
            <span className="text-sm font-bold text-white font-mono">{totalHours} hrs</span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400 flex items-center gap-1.5">
                Traditional Centralized Cloud (AWS)
              </span>
              <span className="text-slate-400 line-through font-mono">${awsCost}</span>
            </div>

            <div className="flex justify-between items-center text-base">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-purple-400" /> NodeShare Marketplace
              </span>
              <span className="text-xl font-extrabold text-emerald-400 font-mono">${nodeShareCost}</span>
            </div>
          </div>

          {/* Savings Highlight Badge */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400">
              <TrendingDown className="w-5 h-5" />
              <div>
                <div className="text-xs font-medium">Estimated Net Savings</div>
                <div className="text-lg font-bold text-emerald-300 font-mono">${savings}</div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/30 text-emerald-300 font-extrabold text-sm border border-emerald-500/40">
              SAVE {savingsPct}%
            </span>
          </div>

          <Link
            to="/marketplace"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-purple transition-transform hover:scale-[1.02]"
          >
            Explore Matching Marketplace Nodes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
