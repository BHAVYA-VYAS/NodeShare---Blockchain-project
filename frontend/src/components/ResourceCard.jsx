import React from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  Star,
  ShieldCheck,
  Zap,
  Globe,
  HardDrive,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function ResourceCard({ node, onRent }) {
  return (
    <div className="glass-card rounded-3xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1 relative overflow-hidden shadow-xl">
      
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/20 transition-all" />

      <div>
        {/* Top Provider Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <img
              src={node.provider.avatar}
              alt={node.provider.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-500/50"
            />
            <div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-xs text-white max-w-[130px] truncate">{node.provider.name}</span>
                {node.provider.verified && (
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" title="Verified Host" />
                )}
              </div>
              <span className="text-[10px] text-slate-400 font-mono block">{node.provider.location}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20 text-amber-400 text-xs font-bold font-mono">
            <Star className="w-3 h-3 fill-amber-400" />
            <span>{node.provider.rating}</span>
          </div>
        </div>

        {/* Title & Badge */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono">
              {node.badge || node.type}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {node.status} ({node.uptime}%)
            </span>
          </div>

          <h3 className="font-extrabold text-base text-white group-hover:text-purple-300 transition-colors line-clamp-1">
            {node.title}
          </h3>
        </div>

        {/* Spec Bullet Highlights Grid */}
        <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
            <div className="text-[10px] text-slate-400 uppercase">Compute Power</div>
            <div className="font-bold text-purple-300 flex items-center gap-1">
              <Zap className="w-3 h-3 text-purple-400" /> {node.tflops} TFLOPS
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
            <div className="text-[10px] text-slate-400 uppercase">System RAM</div>
            <div className="font-bold text-slate-200">{node.ram}</div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
            <div className="text-[10px] text-slate-400 uppercase">NVMe Storage</div>
            <div className="font-bold text-slate-200">{node.storage}</div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
            <div className="text-[10px] text-slate-400 uppercase">Processor</div>
            <div className="font-bold text-blue-300 truncate">{node.cpu}</div>
          </div>
        </div>
      </div>

      {/* Footer Price & Rent CTA */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] text-slate-400 uppercase font-mono block">On-Demand Rate</span>
          <div className="text-xl font-extrabold text-white font-mono">
            ${node.pricePerHour.toFixed(2)}
            <span className="text-xs font-normal text-slate-400"> / hr</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/resource/${node.id}`}
            className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Specs
          </Link>

          <button
            onClick={onRent}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-glow-purple flex items-center gap-1.5 transition-all"
          >
            Rent Now
          </button>
        </div>
      </div>

    </div>
  );
}
