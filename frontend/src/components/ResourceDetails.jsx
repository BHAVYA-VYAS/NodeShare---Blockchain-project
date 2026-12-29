import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import RentModal from '../components/RentModal';
import {
  Zap,
  Star,
  ShieldCheck,
  Cpu,
  HardDrive,
  Clock,
  ArrowLeft,
  Activity,
  CheckCircle2,
  Lock,
  MessageSquare,
  Globe,
  Gauge
} from 'lucide-react';

export default function ResourceDetails() {
  const { id } = useParams();
  const { nodes } = useApp();
  const [node, setNode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [calcHours, setCalcHours] = useState(12);
  const [showRentModal, setShowRentModal] = useState(false);

  useEffect(() => {
    // Find node by id
    const found = nodes.find((n) => n.id === id);
    if (found) {
      setNode(found);
    } else if (nodes.length > 0) {
      setNode(nodes[0]); // fallback
    }
    setLoading(false);
  }, [id, nodes]);

  if (loading || !node) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-400 text-xs">Loading compute node specifications...</p>
      </div>
    );
  }

  const estTotal = (node.pricePerHour * calcHours).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Back Link */}
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Marketplace
      </Link>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Details & Telemetry */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Header Card */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {node.badge || node.type}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Status: {node.status} ({node.uptime}% Uptime)
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{node.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300 font-mono border-t border-white/10 pt-4">
              <div>Region: <strong className="text-white">{node.region || node.provider.location}</strong></div>
              <div>Compute Power: <strong className="text-purple-300">{node.tflops} TFLOPS</strong></div>
              <div>Category: <strong className="text-blue-300">{node.category || 'AI Compute'}</strong></div>
            </div>
          </div>

          {/* Complete Specifications Grid */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" /> Complete Hardware & Container Specifications
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">Graphics Accelerator</div>
                <div className="text-white font-bold">{node.gpu}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">Central Processor (CPU)</div>
                <div className="text-white font-bold">{node.cpu}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">System RAM</div>
                <div className="text-white font-bold">{node.ram}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">NVMe Storage</div>
                <div className="text-white font-bold">{node.storage}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">CUDA / Tensor Cores</div>
                <div className="text-purple-300 font-bold">{node.specs?.cudaCores || 16384} Cores</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">Network Fiber Speed</div>
                <div className="text-blue-300 font-bold">{node.specs?.networkSpeed || "10 Gbps Fiber"}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">Virtualization Hypervisor</div>
                <div className="text-emerald-300 font-bold">{node.specs?.virtualization || "KVM Isolated Container"}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">NVIDIA Driver Version</div>
                <div className="text-slate-200 font-bold">{node.specs?.driverVersion || "550.54.14"}</div>
              </div>
            </div>
          </div>

          {/* Live Telemetry Health Monitor */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400 animate-pulse" /> Live Telemetry & Health Diagnostics
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono">Updated 1s ago</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-mono">
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20">
                <div className="text-[10px] text-slate-400 uppercase">GPU Temp</div>
                <div className="text-xl font-bold text-emerald-300 mt-1">62°C</div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/20">
                <div className="text-[10px] text-slate-400 uppercase">Mem Bandwidth</div>
                <div className="text-xl font-bold text-purple-300 mt-1">{node.specs?.bandwidth || '1008 GB/s'}</div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-500/20">
                <div className="text-[10px] text-slate-400 uppercase">Node Latency</div>
                <div className="text-xl font-bold text-blue-300 mt-1">12 ms</div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/20">
                <div className="text-[10px] text-slate-400 uppercase">Sandbox Security</div>
                <div className="text-xl font-bold text-amber-300 mt-1">Verified</div>
              </div>
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-400" /> Customer Reviews & Uptime Audit
              </h3>
              <div className="flex items-center gap-1 text-amber-400 font-bold font-mono text-sm">
                <Star className="w-4 h-4 fill-amber-400" /> {node.provider.rating} ({node.reviewsCount || 48} reviews)
              </div>
            </div>

            <div className="space-y-4 divide-y divide-white/5">
              {(node.reviews && node.reviews.length > 0) ? (
                node.reviews.map((rev) => (
                  <div key={rev.id} className="pt-4 first:pt-0 space-y-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white">{rev.user}</span>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-300 leading-relaxed pt-1">{rev.comment}</p>
                  </div>
                ))
              ) : (
                <div className="pt-4 text-xs text-slate-400 italic">No reviews yet for this listing. Be the first to rent and leave a review!</div>
              )}
            </div>
          </div>

        </div>

        {/* Right Col: Price Calculator & Booking Widget */}
        <div className="space-y-6">
          
          {/* Booking Card */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/30 shadow-2xl space-y-6 sticky top-28">
            <div>
              <span className="text-[10px] uppercase font-mono text-slate-400">Hourly Rate</span>
              <div className="text-3xl font-extrabold text-white font-mono mt-1">
                ${node.pricePerHour.toFixed(2)}
                <span className="text-sm font-normal text-slate-400"> / hr</span>
              </div>
            </div>

            {/* Quick Price Calculator */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300">Test Duration</span>
                <span className="text-purple-300 font-mono">{calcHours} Hours</span>
              </div>
              <input
                type="range"
                min="1"
                max="72"
                value={calcHours}
                onChange={(e) => setCalcHours(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Hardware rate ({calcHours}h)</span>
                  <span>${(node.pricePerHour * calcHours).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Network Isolation Escrow</span>
                  <span className="text-emerald-400">Free</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-bold">
                  <span className="text-white">Total Estimate</span>
                  <span className="text-purple-300">${estTotal} USD</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowRentModal(true)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-sm uppercase tracking-wider shadow-glow-purple transition-all duration-300 hover:scale-105"
            >
              Book & Deploy Now (${node.pricePerHour.toFixed(2)}/hr)
            </button>

            {/* Provider Profile Snippet */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3 pt-4">
              <div className="text-[10px] uppercase font-mono text-slate-400">Host Provider Profile</div>
              <div className="flex items-center gap-3">
                <img
                  src={node.provider.avatar}
                  alt={node.provider.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-500/50"
                />
                <div>
                  <h4 className="font-bold text-white text-xs flex items-center gap-1.5">
                    {node.provider.name}
                    {node.provider.verified && <ShieldCheck className="w-4 h-4 text-blue-400" />}
                  </h4>
                  <div className="text-[11px] text-slate-400">{node.provider.completedJobs} jobs completed</div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {showRentModal && (
        <RentModal
          node={node}
          onClose={() => setShowRentModal(false)}
        />
      )}

    </div>
  );
}
