import React from 'react';
import { useApp } from '../context/AppContext';
import GlobalNodeVisualizer from '../components/GlobalNodeVisualizer';
import {
  BarChart3,
  Globe,
  Activity,
  Cpu,
  Server,
  Zap,
  TrendingUp,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function AnalyticsPage() {
  const { stats } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="border-b border-white/10 pb-6">
        <span className="text-purple-400 font-mono text-xs font-bold uppercase tracking-wider">Real-Time Network Telemetry</span>
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          Global Mesh Grid Analytics
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Live monitoring of active nodes, compute power distribution, network throughput, and global latency.
        </p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Total Marketplace Nodes</div>
          <div className="text-4xl font-extrabold text-white font-mono">{stats.totalNodes.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
            <TrendingUp className="w-3.5 h-3.5" /> +320 nodes added this week
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Total Compute Power</div>
          <div className="text-4xl font-extrabold text-purple-300 font-mono">184.5 PFLOPS</div>
          <div className="text-[11px] text-slate-400 font-mono">FP32 Tensor Float Precision</div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Resource Utilization</div>
          <div className="text-4xl font-extrabold text-blue-400 font-mono">92.4%</div>
          <div className="text-[11px] text-slate-400 font-mono">High demand for RTX 4090 / A100</div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Global Mesh Uptime</div>
          <div className="text-4xl font-extrabold text-emerald-400 font-mono">99.99%</div>
          <div className="text-[11px] text-slate-400 font-mono">Average Latency: 14ms</div>
        </div>
      </div>

      {/* Live Topology Map */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-400" /> Geographic Node Topology Grid
          </h2>
          <span className="text-xs text-slate-400 font-mono">64 Countries Connected</span>
        </div>
        <GlobalNodeVisualizer />
      </div>

      {/* Resource Utilization & Regional Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Resource Demand Breakdown */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-400" /> Compute Workload Demand by Category
          </h3>

          <div className="space-y-4 font-mono text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Generative AI & LLM Finetuning (NVIDIA A100/H100)</span>
                <span className="text-purple-300 font-bold">64%</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" style={{ width: '64%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>3D Graphics & Blender Rendering (RTX 4090/4080)</span>
                <span className="text-blue-300 font-bold">22%</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: '22%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Code Compilation & Scientific Simulations (Threadripper/EPYC)</span>
                <span className="text-emerald-300 font-bold">10%</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '10%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Storage Vaults & Dataset Caching</span>
                <span className="text-amber-300 font-bold">4%</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '4%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Regional Distribution Table */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-emerald-400" /> Geographic Region Distribution
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Region Zone</th>
                  <th className="py-2.5 px-3">Nodes</th>
                  <th className="py-2.5 px-3">Compute (PFLOPS)</th>
                  <th className="py-2.5 px-3 text-right">Avg Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5">
                  <td className="py-3 px-3 font-bold text-white">North America (US-East/West)</td>
                  <td className="py-3 px-3 text-purple-300">2,054</td>
                  <td className="py-3 px-3 font-bold text-white">78.2</td>
                  <td className="py-3 px-3 text-right text-emerald-400">9 ms</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-3 px-3 font-bold text-white">Europe (EU-Central Frankfurt)</td>
                  <td className="py-3 px-3 text-purple-300">1,510</td>
                  <td className="py-3 px-3 font-bold text-white">56.4</td>
                  <td className="py-3 px-3 text-right text-emerald-400">14 ms</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-3 px-3 font-bold text-white">Asia Pacific (Tokyo / Singapore)</td>
                  <td className="py-3 px-3 text-purple-300">1,076</td>
                  <td className="py-3 px-3 font-bold text-white">41.8</td>
                  <td className="py-3 px-3 text-right text-emerald-400">18 ms</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-3 px-3 font-bold text-white">Latin America & Others</td>
                  <td className="py-3 px-3 text-purple-300">250</td>
                  <td className="py-3 px-3 font-bold text-white">8.1</td>
                  <td className="py-3 px-3 text-right text-amber-400">32 ms</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
