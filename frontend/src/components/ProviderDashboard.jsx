import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import AddResourceModal from '../components/AddResourceModal';
import WalletModal from '../components/WalletModal';
import {
  DollarSign,
  TrendingUp,
  Clock,
  Cpu,
  Plus,
  Power,
  Trash2,
  Edit,
  CheckCircle2,
  BarChart3,
  Server
} from 'lucide-react';

export default function ProviderDashboard() {
  const { nodes, user } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  // Demo provider state
  const [myResources, setMyResources] = useState([
    { id: "node-101", title: "NVIDIA RTX 4090 Monster Rig", status: "Active", pricePerHour: 0.45, uptime: 99.98, totalRentedHours: 1840, type: "GPU" },
    { id: "node-107", title: "Dual RTX 3090 Deep Learning Node", status: "Active", pricePerHour: 0.65, uptime: 99.90, totalRentedHours: 2100, type: "GPU" },
    { id: "node-108", title: "128 Core EPYC Dedicated Host", status: "Offline", pricePerHour: 1.20, uptime: 99.70, totalRentedHours: 950, type: "CPU" }
  ]);

  const toggleResourceStatus = (id) => {
    setMyResources((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: item.status === 'Active' ? 'Offline' : 'Active' } : item
      )
    );
  };

  const deleteResource = (id) => {
    setMyResources((prev) => prev.filter((item) => item.id !== id));
  };

  const totalEarnings = 4892.40;
  const monthlyEarnings = 1350.20;
  const totalHoursShared = 4890;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-purple-400 font-mono text-xs font-bold uppercase tracking-wider">Host Control Panel</span>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            Hardware Provider Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Monetize your GPU/CPU server infrastructure. Payouts are deposited in real-time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowWithdrawModal(true)}
            className="px-4 py-2.5 rounded-xl bg-purple-900/40 hover:bg-purple-900/60 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-2 transition-colors"
          >
            <DollarSign className="w-4 h-4 text-emerald-400" /> Withdraw Earnings
          </button>
          
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-glow-purple transition-all"
          >
            <Plus className="w-4 h-4" /> Add Compute Node
          </button>
        </div>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase">
            <span>Total Lifetime Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono">
            ${totalEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> +18.4% from last month
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase">
            <span>This Month's Payout</span>
            <DollarSign className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-extrabold text-purple-300 font-mono">
            ${monthlyEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] text-slate-400">Next payout in 3 days</div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase">
            <span>Compute Hours Shared</span>
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">
            {totalHoursShared.toLocaleString()} hrs
          </div>
          <div className="text-[11px] text-slate-400">Average 16.4 hrs/day utilization</div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase">
            <span>Hosted Node Status</span>
            <Server className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">
            {myResources.filter(r => r.status === 'Active').length} / {myResources.length} Active
          </div>
          <div className="text-[11px] text-emerald-400 font-mono">Mesh Uptime: 99.98%</div>
        </div>

      </div>

      {/* Earnings & Utilization Charts Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Earnings Chart */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" /> Monthly Revenue Trend (USD)
            </h3>
            <span className="text-xs text-slate-400 font-mono">H1 2026</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 px-4 border-b border-white/10 font-mono text-xs">
            {[
              { month: 'Jan', val: 420 },
              { month: 'Feb', val: 680 },
              { month: 'Mar', val: 910 },
              { month: 'Apr', val: 1100 },
              { month: 'May', val: 1250 },
              { month: 'Jun', val: 1350 }
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] text-purple-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                  ${bar.val}
                </span>
                <div
                  style={{ height: `${(bar.val / 1400) * 100}%` }}
                  className="w-full bg-gradient-to-t from-purple-600 to-blue-500 rounded-t-lg group-hover:from-purple-500 group-hover:to-pink-500 transition-all shadow-glow-purple"
                />
                <span className="text-[11px] text-slate-400">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Node Utilization */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-400" /> Weekly Node Capacity Utilization (%)
            </h3>
            <span className="text-xs text-slate-400 font-mono">Last 7 Days</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 px-4 border-b border-white/10 font-mono text-xs">
            {[
              { day: 'Mon', pct: 78 },
              { day: 'Tue', pct: 92 },
              { day: 'Wed', pct: 88 },
              { day: 'Thu', pct: 95 },
              { day: 'Fri', pct: 89 },
              { day: 'Sat', pct: 96 },
              { day: 'Sun', pct: 91 }
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] text-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                  {bar.pct}%
                </span>
                <div
                  style={{ height: `${bar.pct}%` }}
                  className="w-full bg-gradient-to-t from-emerald-600 to-teal-400 rounded-t-lg group-hover:brightness-125 transition-all"
                />
                <span className="text-[11px] text-slate-400">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Hosted Resources Management Table */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Your Listed Compute Resources</h3>
            <p className="text-xs text-slate-400">Manage online status, hourly rates, and specifications</p>
          </div>
          <span className="text-xs text-slate-400 font-mono">{myResources.length} Total Registered Nodes</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Node Title</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Hourly Rate</th>
                <th className="py-3 px-4">Uptime %</th>
                <th className="py-3 px-4">Total Rented</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {myResources.map((res) => (
                <tr key={res.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold text-white">{res.title}</td>
                  <td className="py-4 px-4 text-purple-300">{res.type}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        res.status === 'Active'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {res.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-emerald-400">${res.pricePerHour.toFixed(2)} / hr</td>
                  <td className="py-4 px-4 text-slate-300">{res.uptime}%</td>
                  <td className="py-4 px-4 text-slate-300">{res.totalRentedHours} hrs</td>
                  <td className="py-4 px-4 text-right space-x-2">
                    <button
                      onClick={() => toggleResourceStatus(res.id)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white"
                      title="Toggle Online/Offline Status"
                    >
                      <Power className={`w-4 h-4 ${res.status === 'Active' ? 'text-emerald-400' : 'text-slate-500'}`} />
                    </button>

                    <button
                      onClick={() => deleteResource(res.id)}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                      title="Remove Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <AddResourceModal onClose={() => setShowAddModal(false)} />
      )}

      {showWithdrawModal && (
        <WalletModal mode="withdraw" onClose={() => setShowWithdrawModal(false)} />
      )}

    </div>
  );
}
