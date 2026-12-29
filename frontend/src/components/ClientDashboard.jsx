import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import WalletModal from '../components/WalletModal';
import {
  Server,
  Terminal,
  ExternalLink,
  Play,
  Square,
  Clock,
  Wallet,
  Bookmark,
  ShieldCheck,
  Zap,
  Activity,
  CheckCircle2,
  Copy
} from 'lucide-react';

export default function ClientDashboard() {
  const { rentals, wallet } = useApp();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [terminalModalRent, setTerminalModalRent] = useState(null);
  const [copiedIp, setCopiedIp] = useState(false);

  // Active rentals
  const activeRentals = rentals.filter((r) => r.status === 'Active');
  const pastRentals = rentals.filter((r) => r.status !== 'Active');

  const copySshCommand = (rent) => {
    const cmd = `ssh root@${rent.ipAddress} -p ${rent.sshPort}`;
    navigator.clipboard.writeText(cmd);
    setCopiedIp(true);
    setTimeout(() => setCopiedIp(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-blue-400 font-mono text-xs font-bold uppercase tracking-wider">Workload Controller</span>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            Client Compute Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Monitor active container instances, SSH connection credentials, and compute usage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs font-mono">
            <Wallet className="w-4 h-4 text-purple-400" />
            <span className="text-slate-400">Balance:</span>
            <span className="font-bold text-emerald-400">${wallet.balanceUSD.toFixed(2)} USD</span>
          </div>

          <button
            onClick={() => setShowWalletModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-glow-purple transition-all"
          >
            Deposit Funds
          </button>
        </div>
      </div>

      {/* Active Workload Instances Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-emerald-400" /> Active Compute Instances ({activeRentals.length})
          </h2>
          <span className="text-xs text-slate-400 font-mono">Auto-syncing every 5s</span>
        </div>

        {activeRentals.length === 0 ? (
          <div className="glass-panel rounded-3xl p-8 text-center space-y-3">
            <Zap className="w-10 h-10 text-purple-400 mx-auto" />
            <h3 className="text-base font-bold text-white">No Active Rentals Currently Running</h3>
            <p className="text-xs text-slate-400">Explore the marketplace to deploy high-speed GPU or CPU nodes.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeRentals.map((rent) => (
              <div
                key={rent.id}
                className="glass-card rounded-3xl p-6 border border-emerald-500/30 space-y-5 relative overflow-hidden shadow-glow-cyan"
              >
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Container Active
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{rent.title}</h3>
                    <p className="text-xs text-slate-400">Hosted by <strong className="text-slate-200">{rent.provider}</strong></p>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-[10px] text-slate-400 uppercase block">Rate</span>
                    <span className="text-base font-bold text-purple-300">${rent.hourlyRate}/hr</span>
                  </div>
                </div>

                {/* SSH Command Box */}
                <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/10 pb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-purple-400" /> Root SSH Terminal Link
                    </span>
                    <button
                      onClick={() => copySshCommand(rent)}
                      className="text-purple-400 hover:text-purple-300 flex items-center gap-1 font-sans text-[11px]"
                    >
                      <Copy className="w-3 h-3" /> {copiedIp ? 'Copied!' : 'Copy SSH'}
                    </button>
                  </div>
                  <div className="text-emerald-400 select-all font-semibold">
                    ssh root@{rent.ipAddress} -p {rent.sshPort}
                  </div>
                </div>

                {/* Telemetry Stats Pills */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-slate-400">VRAM Temp</div>
                    <div className="font-bold text-emerald-400 mt-0.5">{rent.gpuTemp || '62°C'}</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-slate-400">Memory Usage</div>
                    <div className="font-bold text-purple-300 mt-0.5">{rent.vramUsage || '18.4 GB'}</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-slate-400">Allocated Hours</div>
                    <div className="font-bold text-blue-300 mt-0.5">{rent.hoursRented} hrs</div>
                  </div>
                </div>

                {/* Launch Links & Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10 gap-3 text-xs">
                  <a
                    href={rent.jupyterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-300 font-bold flex items-center gap-1.5 transition-colors"
                  >
                    Open Jupyter Lab <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => setTerminalModalRent(rent)}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold flex items-center gap-1.5"
                  >
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Web Console
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Rental History Log */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
        <h3 className="text-lg font-bold text-white">Rental History & Completed Sessions</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Workload Title</th>
                <th className="py-3 px-4">Provider</th>
                <th className="py-3 px-4">Start Date</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Total Billed</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {pastRentals.map((r) => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold text-white">{r.title}</td>
                  <td className="py-4 px-4 text-slate-300">{r.provider}</td>
                  <td className="py-4 px-4 text-slate-400">{r.startTime}</td>
                  <td className="py-4 px-4 text-slate-300">{r.hoursRented} hrs</td>
                  <td className="py-4 px-4 font-bold text-emerald-400">${r.totalCost.toFixed(2)}</td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">Completed</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="text-purple-400 hover:text-purple-300 font-bold underline">Download PDF</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Web Terminal Simulator Modal */}
      {terminalModalRent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-2xl rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Terminal className="w-4 h-4" /> root@{terminalModalRent.ipAddress}:{terminalModalRent.sshPort}
              </div>
              <button
                onClick={() => setTerminalModalRent(null)}
                className="text-slate-400 hover:text-white"
              >
                Close Console
              </button>
            </div>

            <div className="p-4 rounded-xl bg-black text-emerald-400 space-y-2 h-64 overflow-y-auto border border-emerald-500/20">
              <div>Linux nodeshare-container-801 6.5.0-35-generic #35-Ubuntu SMP x86_64</div>
              <div>CUDA Driver Version: 550.54.14 | CUDA Version: 12.4</div>
              <div>nvidia-smi check: NVIDIA GeForce RTX 4090 [24576MiB]</div>
              <div className="text-slate-400">[root@nodeshare-container ~]# nvidia-smi</div>
              <div className="text-slate-300 font-mono">
                +-----------------------------------------------------------------------------------------+<br/>
                | NVIDIA-SMI 550.54.14              Driver Version: 550.54.14      CUDA Version: 12.4     |<br/>
                |---------------------------------+------------------------+----------------------+<br/>
                | GPU  Name        Persistence-M | Bus-Id        Disp.A | Volatile Uncorr. ECC |<br/>
                | Fan  Temp   Perf          Pwr:Usage/Cap |           Memory-Usage | GPU-Util  Compute M. |<br/>
                |=================================+========================+======================|<br/>
                |   0  NVIDIA GeForce ...  Off | 00000000:01:00.0  Off |                  N/A |<br/>
                | 35%   62C    P2           180W / 450W |    18420MiB / 24576MiB |    94%      Default |<br/>
                +---------------------------------+------------------------+----------------------+
              </div>
              <div className="text-emerald-400 font-bold animate-pulse">[root@nodeshare-container ~]# _</div>
            </div>
          </div>
        </div>
      )}

      {showWalletModal && (
        <WalletModal mode="deposit" onClose={() => setShowWalletModal(false)} />
      )}

    </div>
  );
}
