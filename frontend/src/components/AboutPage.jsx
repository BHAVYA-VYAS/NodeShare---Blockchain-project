import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  ShieldCheck,
  Zap,
  Lock,
  Cpu,
  Coins,
  ArrowRight,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-purple-400 font-mono text-xs font-bold uppercase tracking-wider">
          The DePIN Compute Protocol
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
          Democratizing Global Compute Power for <span className="text-gradient-primary">Everyone</span>
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          NodeShare is building the open, trustless peer-to-peer cloud infrastructure layer. 
          We connect millions of idle GPUs & CPUs directly to developers, researchers, and creators without intermediaries.
        </p>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-4">
          <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30 w-fit">
            <Globe className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Our Mission</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Centralized cloud monopolies impose exorbitant margins and restrictive lock-ins on developers training frontier AI models. Our mission is to lower compute costs by 80% while empowering hardware owners to earn revenue on idle infrastructure.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-4">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 w-fit">
            <Zap className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Our Vision</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We envision a world where compute capacity is as frictionless and liquid as financial liquidity. Anyone with a high-performance GPU, mining rig, or server rack can plug into the NodeShare mesh and monetize compute cycles seamlessly.
          </p>
        </div>
      </div>

      {/* Comparison Table: NodeShare vs Centralized Cloud (AWS / GCP) */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/20 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white">NodeShare vs Centralized Hyperscalers</h2>
          <p className="text-xs text-slate-400">Why decentralized compute outperforms traditional cloud providers</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="py-4 px-4">Feature / Metric</th>
                <th className="py-4 px-4 text-purple-300">NodeShare DePIN Mesh</th>
                <th className="py-4 px-4 text-slate-400">AWS / Google Cloud / Azure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="hover:bg-white/5">
                <td className="py-4 px-4 font-bold text-white">NVIDIA RTX 4090 Hourly Cost</td>
                <td className="py-4 px-4 font-bold text-emerald-400">$0.40 – $0.50 / hr</td>
                <td className="py-4 px-4 text-rose-400 font-bold">$2.10 – $2.80 / hr (4.5x higher)</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="py-4 px-4 font-bold text-white">Commitment / Contracts</td>
                <td className="py-4 px-4 text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Pay per minute, zero lock-in
                </td>
                <td className="py-4 px-4 text-slate-400 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-rose-400" /> Require annual upfront reservations
                </td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="py-4 px-4 font-bold text-white">Payment Options</td>
                <td className="py-4 px-4 text-emerald-400">Non-custodial Crypto / USDC / Card</td>
                <td className="py-4 px-4 text-slate-400">Corporate Credit Cards & Wire only</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="py-4 px-4 font-bold text-white">Security & Privacy</td>
                <td className="py-4 px-4 text-emerald-400">Zero-Knowledge Hardware ISO MicroVMs</td>
                <td className="py-4 px-4 text-slate-400">Proprietary Hypervisor Telemetry</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="py-4 px-4 font-bold text-white">Host Hardware Monetization</td>
                <td className="py-4 px-4 text-emerald-400 font-bold">Anyone can host & earn P2P</td>
                <td className="py-4 px-4 text-rose-400 font-bold">Data Center Monopolies only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA Box */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 text-center space-y-6 bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30">
        <h2 className="text-3xl font-extrabold text-white">Ready to join the decentralized cloud revolution?</h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Rent a compute node in seconds or list your hardware to start earning passive income.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            to="/marketplace"
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-glow-purple"
          >
            Browse Marketplace
          </Link>
          <Link
            to="/provider-dashboard"
            className="px-8 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider"
          >
            Become a Provider
          </Link>
        </div>
      </div>

    </div>
  );
}
