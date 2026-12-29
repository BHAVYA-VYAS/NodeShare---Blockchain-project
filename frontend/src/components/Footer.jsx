import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Github, Twitter, Disc as Discord, Send, ShieldCheck, Zap, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060810]/95 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-glow-purple">
                <div className="w-full h-full bg-[#0a0d18] rounded-[10px] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-purple-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Node<span className="text-gradient-primary">Share</span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              NodeShare is the next-generation Decentralized Physical Infrastructure Network (DePIN) for cloud computing, connecting global idle CPU/GPU hardware to AI developers & researchers.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-sky-400 border border-white/10 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://discord.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-indigo-400 border border-white/10 transition-colors">
                <Discord className="w-4 h-4" />
              </a>
              <a href="https://t.me" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-blue-400 border border-white/10 transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">Marketplace</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/marketplace?type=GPU" className="hover:text-purple-400 transition-colors">NVIDIA RTX GPUs</Link></li>
              <li><Link to="/marketplace?type=GPU" className="hover:text-purple-400 transition-colors">A100 & H100 Enterprise</Link></li>
              <li><Link to="/marketplace?type=CPU" className="hover:text-purple-400 transition-colors">AMD Threadripper Nodes</Link></li>
              <li><Link to="/marketplace?type=Storage" className="hover:text-purple-400 transition-colors">Storage Vaults</Link></li>
              <li><Link to="/analytics" className="hover:text-purple-400 transition-colors">Network Telemetry</Link></li>
            </ul>
          </div>

          {/* Dashboards & Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">Platform</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/client-dashboard" className="hover:text-purple-400 transition-colors">Client Rentals</Link></li>
              <li><Link to="/provider-dashboard" className="hover:text-purple-400 transition-colors">Host & Earn (Providers)</Link></li>
              <li><Link to="/wallet" className="hover:text-purple-400 transition-colors">Crypto Wallet Escrow</Link></li>
              <li><Link to="/admin" className="hover:text-purple-400 transition-colors">Admin Governance</Link></li>
              <li><Link to="/about" className="hover:text-purple-400 transition-colors">DePIN Protocol Vision</Link></li>
            </ul>
          </div>

          {/* Contact & Status */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">Mesh Status</h4>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                All 4,890 Nodes Operational
              </div>
              <p className="text-[11px] text-slate-400">Avg Mesh Latency: 14ms</p>
              <p className="text-[11px] text-slate-400">Uptime: 99.99%</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} NodeShare Protocol Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Security Audit</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
