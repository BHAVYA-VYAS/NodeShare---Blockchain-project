import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  Users,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Server,
  DollarSign,
  Activity,
  Search,
  Lock,
  Eye
} from 'lucide-react';

export default function AdminPanel() {
  const { nodes } = useApp();
  const [activeTab, setActiveTab] = useState('approvals'); // approvals, users, moderation, health

  // Demo Admin State
  const [pendingApprovals, setPendingApprovals] = useState([
    { id: "app-101", providerName: "QuantumEdge Systems", nodeTitle: "4x RTX 4090 Workstation Cluster", gpu: "4x RTX 4090 24GB", region: "US-West", submitDate: "2026-07-29", benchmarkScore: "330 TFLOPS" },
    { id: "app-102", providerName: "Nordic Compute Grid", nodeTitle: "EPYC 9654 Dedicated Server", gpu: "None (CPU Compute)", region: "EU-North", submitDate: "2026-07-29", benchmarkScore: "96 Cores / 192 Threads" },
    { id: "app-103", providerName: "Tokyo Cloud Nodes", nodeTitle: "Single NVIDIA H100 SXM5 Node", gpu: "NVIDIA H100 80GB", region: "Asia-East", submitDate: "2026-07-28", benchmarkScore: "989 TFLOPS" }
  ]);

  const [usersList, setUsersList] = useState([
    { id: "u-1", name: "CyberGrid Labs", email: "cybergrid@labs.com", role: "Provider", status: "Active", nodesHosted: 4 },
    { id: "u-2", name: "Alex AI Research", email: "alex@airesearch.io", role: "Client", status: "Active", rentalsCount: 12 },
    { id: "u-3", name: "Helios Computing", email: "contact@helios.net", role: "Provider", status: "Active", nodesHosted: 2 },
    { id: "u-4", name: "Suspicious Host #88", email: "bot88@temp.com", role: "Provider", status: "Suspended", nodesHosted: 0 }
  ]);

  const approveProvider = (id) => {
    setPendingApprovals(prev => prev.filter(a => a.id !== id));
  };

  const toggleUserStatus = (id) => {
    setUsersList(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">Protocol Oversight</span>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            Admin Governance & Moderation
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Review host node benchmarks, manage user accounts, resolve disputes, and monitor network fees.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-amber-400" /> Admin Privileges Enabled
          </span>
        </div>
      </div>

      {/* Admin Stat Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Protocol Fee Revenue (5%)</div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono">$171,040 USD</div>
          <div className="text-[11px] text-slate-400">Accrued to Protocol Treasury</div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Pending Host Approvals</div>
          <div className="text-3xl font-extrabold text-amber-300 font-mono">{pendingApprovals.length} Nodes</div>
          <div className="text-[11px] text-amber-400 font-mono">Requires Hardware Verification</div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Total Platform Accounts</div>
          <div className="text-3xl font-extrabold text-white font-mono">14,850 Users</div>
          <div className="text-[11px] text-slate-400">3,420 Active Providers</div>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase">Open Support Disputes</div>
          <div className="text-3xl font-extrabold text-blue-400 font-mono">2 Tickets</div>
          <div className="text-[11px] text-emerald-400 font-mono">99.9% Uptime Verified</div>
        </div>
      </div>

      {/* Admin Tab Selector */}
      <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 text-xs font-bold w-fit">
        {[
          { id: 'approvals', label: 'Pending Node Approvals', count: pendingApprovals.length },
          { id: 'users', label: 'User Account Management', count: usersList.length },
          { id: 'moderation', label: 'Resource Moderation & Security', count: 0 },
          { id: 'health', label: 'Mesh Infrastructure Health', count: 0 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/30 text-amber-300 text-[10px]">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab 1: Pending Provider Approvals Pipeline */}
      {activeTab === 'approvals' && (
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Pending Provider Hardware Benchmark Review</h3>
              <p className="text-xs text-slate-400">Review specs, bandwidth throughput, and benchmark scores before publishing to marketplace</p>
            </div>
            <span className="text-xs text-slate-400 font-mono">{pendingApprovals.length} Queue Items</span>
          </div>

          {pendingApprovals.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs font-mono">All node submissions approved! Queue is clear.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Provider / Host</th>
                    <th className="py-3 px-4">Node Hardware Title</th>
                    <th className="py-3 px-4">Accelerator Specs</th>
                    <th className="py-3 px-4">Region Zone</th>
                    <th className="py-3 px-4">Benchmark Test</th>
                    <th className="py-3 px-4 text-right">Approval Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {pendingApprovals.map((app) => (
                    <tr key={app.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-bold text-white">{app.providerName}</td>
                      <td className="py-4 px-4 text-purple-300 font-semibold">{app.nodeTitle}</td>
                      <td className="py-4 px-4 text-slate-300">{app.gpu}</td>
                      <td className="py-4 px-4 text-slate-400">{app.region}</td>
                      <td className="py-4 px-4 text-emerald-400 font-bold">{app.benchmarkScore}</td>
                      <td className="py-4 px-4 text-right space-x-2">
                        <button
                          onClick={() => approveProvider(app.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-[11px] inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve & Publish
                        </button>
                        <button
                          onClick={() => approveProvider(app.id)}
                          className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold text-[11px] inline-flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: User Account Management */}
      {activeTab === 'users' && (
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Registered Users & Privileges</h3>
            <span className="text-xs text-slate-400 font-mono">{usersList.length} User Records</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">User Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Account Status</th>
                  <th className="py-3 px-4 text-right">Moderation Toggle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 font-bold text-white">{u.name}</td>
                    <td className="py-4 px-4 text-slate-300">{u.email}</td>
                    <td className="py-4 px-4 text-purple-300 font-bold">{u.role}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                          u.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => toggleUserStatus(u.id)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-[11px] ${
                          u.status === 'Active'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/40'
                        }`}
                      >
                        {u.status === 'Active' ? 'Suspend Account' : 'Reactivate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3 & 4 Info Cards */}
      {(activeTab === 'moderation' || activeTab === 'health') && (
        <div className="glass-panel rounded-3xl p-8 border border-white/10 text-center space-y-4 font-mono">
          <Activity className="w-10 h-10 text-emerald-400 mx-auto animate-pulse" />
          <h3 className="text-lg font-bold text-white">System Diagnostics & Escrow Audits Healthy</h3>
          <p className="text-xs text-slate-400">All 4,890 P2P nodes operating inside verified microVM isolation enclosures.</p>
        </div>
      )}

    </div>
  );
}
