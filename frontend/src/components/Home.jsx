import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import GlobalNodeVisualizer from '../components/GlobalNodeVisualizer';
import ComputeCalculator from '../components/ComputeCalculator';
import InteractiveScrollGraphs from '../components/InteractiveScrollGraphs';
import ResourceCard from '../components/ResourceCard';
import RentModal from '../components/RentModal';
import {
  Zap,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Globe,
  TrendingUp,
  Lock,
  Coins,
  Server,
  Sparkles,
  Star,
  CheckCircle2
} from 'lucide-react';

export default function Home() {
  const { nodes, stats } = useApp();
  const [selectedRentNode, setSelectedRentNode] = useState(null);

  const featuredNodes = nodes.slice(0, 3);

  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 lg:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Background Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-pink-500/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="text-center space-y-6 max-w-4xl mx-auto relative z-10">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-semibold backdrop-blur-md animate-bounce">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Next-Gen Decentralized Physical Infrastructure (DePIN)</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Share Your Computing Power.{' '}
            <span className="text-gradient-primary">Earn While You Sleep.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Harness unused GPU & CPU compute power across a global peer-to-peer mesh grid. 
            Rent enterprise-grade GPUs at up to <strong>80% lower cost</strong> than AWS.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/marketplace"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:to-pink-500 text-white font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-purple transition-all duration-300 hover:scale-105"
            >
              Explore Marketplace <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/provider-dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 backdrop-blur-md transition-all hover:border-purple-500/50"
            >
              <Cpu className="w-5 h-5 text-purple-400" /> Host Node & Earn
            </Link>
          </div>

          {/* Quick Metrics Pills */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zero Intermediary Markup
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant Docker/KVM Provisioning
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Escrow Smart Contract Security
            </div>
          </div>

        </div>

        {/* Global Topology Canvas Graphic */}
        <div className="mt-12 relative z-10 max-w-5xl mx-auto">
          <GlobalNodeVisualizer />
        </div>

      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          
          <div className="space-y-1.5 border-r border-white/10 last:border-0 pr-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono text-gradient-primary">
              {stats.totalNodes.toLocaleString()}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Active Global Nodes</div>
          </div>

          <div className="space-y-1.5 border-r border-white/10 last:border-0 pr-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono text-gradient-cyan">
              {(stats.totalTFLOPS / 1000).toFixed(1)} PFLOPS
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Mesh GPU Power</div>
          </div>

          <div className="space-y-1.5 border-r border-white/10 last:border-0 pr-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono">
              {(stats.totalCpuCores || 64200).toLocaleString()} Cores
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">CPU HPC Cores</div>
          </div>

          <div className="space-y-1.5 border-r border-white/10 last:border-0 pr-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-purple-300 font-mono">
              {((stats.totalStorageTB || 84500) / 1000).toFixed(1)} PB
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Decentralized Storage</div>
          </div>

          <div className="space-y-1.5 border-r border-white/10 last:border-0 pr-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono text-gradient-primary">
              {stats.activeRentals.toLocaleString()}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Active Workloads</div>
          </div>

          <div className="space-y-1.5">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
              ${(stats.totalPaidOutUSD / 1000000).toFixed(2)}M+
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Provider Earnings Paid</div>
          </div>

        </div>
      </section>

      {/* FEATURED MARKETPLACE NODES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-purple-400 text-xs font-mono font-bold uppercase tracking-wider mb-1">
              Top Rated Compute Hardware
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Available Nodes Ready to Rent
            </h2>
          </div>
          <Link
            to="/marketplace"
            className="text-xs font-bold uppercase text-purple-400 hover:text-purple-300 flex items-center gap-1 font-mono"
          >
            View All Nodes ({nodes.length}) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredNodes.map((node) => (
            <ResourceCard
              key={node.id}
              node={node}
              onRentClick={(n) => setSelectedRentNode(n)}
            />
          ))}
        </div>
      </section>

      {/* COMPUTE CALCULATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ComputeCalculator />
      </section>

      {/* 10 INTERACTIVE TELEMETRY GRAPHS ON SCROLL */}
      <InteractiveScrollGraphs />

      {/* FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-purple-400 text-xs font-mono font-bold uppercase tracking-wider">
            Why Choose NodeShare
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Built for Modern AI & High Performance Compute
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A friction-free P2P marketplace engineered for maximum throughput, low latency, and uncompromised privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Globe,
              title: "Decentralized P2P Mesh",
              desc: "No single point of failure. Deploy workloads across thousands of geographically distributed compute providers.",
              color: "text-blue-400"
            },
            {
              icon: Coins,
              title: "Up to 80% Cost Reduction",
              desc: "Eliminate corporate data center overheads and pay strictly for the compute power you utilize.",
              color: "text-emerald-400"
            },
            {
              icon: Lock,
              title: "MicroVM Hardware Isolation",
              desc: "Zero-trust sandbox containers ensure providers cannot inspect your dataset, SSH keys, or AI models.",
              color: "text-purple-400"
            },
            {
              icon: Zap,
              title: "Instant One-Click Launch",
              desc: "Spin up PyTorch, TensorFlow, Jupyter Lab, or Blender rendering environments in under 30 seconds.",
              color: "text-amber-400"
            },
            {
              icon: ShieldCheck,
              title: "Escrow Smart Contracts",
              desc: "Rental payments are locked in escrow and only released to hosts upon verified uptime completion.",
              color: "text-rose-400"
            },
            {
              icon: TrendingUp,
              title: "Passive Hardware Income",
              desc: "Monetize gaming rigs, mining rigs, or idle server racks when you aren't using them.",
              color: "text-cyan-400"
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-3xl p-6 border border-white/10 space-y-3"
              >
                <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 w-fit ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-purple-500/20 shadow-2xl relative overflow-hidden">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-white">How NodeShare Works</h2>
            <p className="text-xs text-slate-400">Seamless workflow for both Compute Clients & Hardware Providers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-3 text-center">
              <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-mono font-bold flex items-center justify-center mx-auto text-sm">
                01
              </div>
              <h3 className="font-bold text-white text-base">Select Hardware</h3>
              <p className="text-xs text-slate-300">Browse marketplace for GPUs (RTX 4090, A100, H100) or high-core CPUs based on your budget.</p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-3 text-center">
              <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-mono font-bold flex items-center justify-center mx-auto text-sm">
                02
              </div>
              <h3 className="font-bold text-white text-base">Deposit & Connect</h3>
              <p className="text-xs text-slate-300">Fund your wallet with crypto/USDC and get instant root SSH / Jupyter Notebook access.</p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-3 text-center">
              <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-mono font-bold flex items-center justify-center mx-auto text-sm">
                03
              </div>
              <h3 className="font-bold text-white text-base">Train & Earn</h3>
              <p className="text-xs text-slate-300">Run AI models or rendering jobs. Providers automatically earn hourly payouts into their wallets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* RENT MODAL */}
      {selectedRentNode && (
        <RentModal
          node={selectedRentNode}
          onClose={() => setSelectedRentNode(null)}
        />
      )}

    </div>
  );
}
