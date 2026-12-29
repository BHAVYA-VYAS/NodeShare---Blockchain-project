import React, { useState } from 'react';
import {
  BookOpen,
  X,
  Layers,
  Database,
  ShieldCheck,
  Lock,
  Cpu,
  Server,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Code2,
  Sparkles
} from 'lucide-react';

export default function ArchitectureModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('flowchart'); // 'flowchart' | 'viva' | 'research'

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-panel rounded-3xl max-w-5xl w-full border border-purple-500/30 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-white relative">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* TITLE HEADER */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold uppercase mb-2">
            <BookOpen className="w-3.5 h-3.5 text-purple-400" />
            <span>NodeShare Architecture & Viva Blueprint</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Decentralized Storage & Compute Architecture
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete technical specification, IPFS vs Blockchain separation, Proof-of-Spacetime verification, and Academic Research Citations.
          </p>
        </div>

        {/* TAB BUTTONS */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveTab('flowchart')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
              activeTab === 'flowchart'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25 border border-purple-400'
                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
            }`}
          >
            <Layers className="w-4 h-4" /> 1. Architecture Flowchart
          </button>

          <button
            onClick={() => setActiveTab('viva')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
              activeTab === 'viva'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 border border-emerald-400'
                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> 2. Viva One-Liner & Q&A
          </button>

          <button
            onClick={() => setActiveTab('research')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
              activeTab === 'research'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400'
                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
            }`}
          >
            <Code2 className="w-4 h-4" /> 3. Research Papers & Citations
          </button>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* TAB 1: ARCHITECTURE FLOWCHART & 5 BLOCKCHAIN USE CASES */}
        {/* ------------------------------------------------------------- */}
        {activeTab === 'flowchart' && (
          <div className="space-y-8 font-mono text-xs">
            
            {/* VIVA GOLDEN RULE BANNER */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 space-y-1">
              <div className="font-bold text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" /> CRITICAL VIVA POINT: Blockchain Par FILE Nahi Jayegi!
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                ❌ <strong>Wrong Concept:</strong> File → Blockchain (Large files are too expensive and inefficient for blockchain storage).<br />
                ✅ <strong>Correct NodeShare Concept:</strong> File → Client Encryption → IPFS/P2P Chunks → CID (`Qm...`) → <strong>Blockchain Smart Contract</strong> (stores metadata, CID, permissions, escrow agreement, & PoSt proofs ONLY).
              </p>
            </div>

            {/* FLOWCHART DIAGRAM */}
            <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="font-bold text-white text-base">Complete NodeShare End-to-End Workflow</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mx-auto text-xs">01</div>
                  <div className="font-bold text-white">Client Encryption</div>
                  <div className="text-[10px] text-slate-400">AES-256-GCM browser encryption before upload.</div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mx-auto text-xs">02</div>
                  <div className="font-bold text-white">IPFS Chunking</div>
                  <div className="text-[10px] text-slate-400">Split into chunks with unique CIDs (`Qm...`) distributed across P2P host nodes.</div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center mx-auto text-xs">03</div>
                  <div className="font-bold text-white">Blockchain Metadata</div>
                  <div className="text-[10px] text-slate-400">On-chain registration of File CID, SHA-256 Hash, Owner & Provider wallet addresses.</div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center mx-auto text-xs">04</div>
                  <div className="font-bold text-white">PoSt Escrow Release</div>
                  <div className="text-[10px] text-slate-400">Periodic SHA-256 PoSt challenges verify continuous node storage to release escrow funds.</div>
                </div>
              </div>
            </div>

            {/* 5 MAJOR BLOCKCHAIN USE CASES */}
            <div className="space-y-4">
              <h3 className="font-bold text-white text-base">5 Major Roles of Blockchain in NodeShare</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-purple-400 font-bold">1. Storage Provider Marketplace</span>
                  <p className="text-[11px] text-slate-300">Providers (e.g. Bhavya 500GB @ ₹5/GB/mo) register disk space & uptime on-chain without central corporate markup.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-blue-400 font-bold">2. Smart Contract Escrow Payments</span>
                  <p className="text-[11px] text-slate-300">User funds locked in escrow → Provider stores data → SHA-256 proof verified → Smart contract auto-releases payment.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-emerald-400 font-bold">3. Proof of Spacetime (PoSt)</span>
                  <p className="text-[11px] text-slate-300">Prevents hosts from deleting files early. Periodic cryptographic challenges verify data continuous availability.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-amber-400 font-bold">4. On-Chain Access Permissions</span>
                  <p className="text-[11px] text-slate-300">Owner `0xABC` delegates Read access to target addresses `0xXYZ` via smart contract permission registry.</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* TAB 2: VIVA ONE-LINER & Q&A DEFENSE */}
        {/* ------------------------------------------------------------- */}
        {activeTab === 'viva' && (
          <div className="space-y-6 font-mono text-xs">
            
            {/* ONE-LINER VIVA DEFINITION */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/30 space-y-3">
              <span className="text-purple-300 font-bold uppercase text-[10px]">Master Viva One-Liner Definition</span>
              <p className="text-sm text-white font-bold italic leading-relaxed">
                "NodeShare uses blockchain not as the storage medium, but as the trust, escrow, permission, and incentive layer connecting users with decentralized IPFS storage & compute providers."
              </p>
            </div>

            {/* COMMON VIVA QUESTIONS & DEFENSES */}
            <div className="space-y-4">
              <h3 className="font-bold text-white text-base">Key Examiner Viva Questions & Answers</h3>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-purple-400 font-bold">Q1: How do you handle file privacy on untrusted host computers?</div>
                  <div className="text-slate-300 text-[11px]">
                    <strong>Answer:</strong> Client-side AES-256 encryption is performed before any data leaves the user's browser. Host nodes only store encrypted binary chunks (e.g. `8F92A7...`) without access to decryption keys.
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-blue-400 font-bold">Q2: How do you verify a provider hasn't deleted your file?</div>
                  <div className="text-slate-300 text-[11px]">
                    <strong>Answer:</strong> NodeShare implements Proof of Spacetime (PoSt). The smart contract issues periodic SHA-256 cryptographic challenges to the provider. If the provider fails to return the matching hash, collateral is slashed and funds refunded.
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-emerald-400 font-bold">Q3: What if a storage provider node goes offline permanently?</div>
                  <div className="text-slate-300 text-[11px]">
                    <strong>Answer:</strong> Data redundancy and Erasure Coding distribute file chunk replicas across multiple peer nodes (Node A, Node B, Node C). If Node B goes offline, the file is reconstructed from remaining online peers.
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* TAB 3: ACADEMIC RESEARCH PAPERS & CITATIONS */}
        {/* ------------------------------------------------------------- */}
        {activeTab === 'research' && (
          <div className="space-y-6 font-mono text-xs">
            <p className="text-slate-300">
              The NodeShare architecture is grounded in academic research literature on decentralized file systems, cryptographic proofs of storage, and blockchain incentives:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-2">
                <span className="text-blue-400 font-bold text-xs">1. IPFS — Content Addressed, Versioned P2P File System</span>
                <p className="text-[11px] text-slate-400">Juan Benet (2014) • arXiv:1407.3561</p>
                <p className="text-[11px] text-slate-300">Explains Content Addressing, Distributed Hash Tables (DHT), and Merkle DAGs for serverless P2P storage.</p>
              </div>

              <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-2">
                <span className="text-purple-400 font-bold text-xs">2. Filecoin — Proof-of-Replication and Proof-of-Spacetime</span>
                <p className="text-[11px] text-slate-400">Protocol Labs (2017)</p>
                <p className="text-[11px] text-slate-300">Defines PoRep & PoSt cryptographic verification mechanisms for verifiable storage contracts.</p>
              </div>

              <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-2">
                <span className="text-emerald-400 font-bold text-xs">3. Towards Decentralised Cloud Storage with IPFS</span>
                <p className="text-[11px] text-slate-400">IEEE Research (2020)</p>
                <p className="text-[11px] text-slate-300">Examines decentralized cloud storage building blocks, performance benchmarks, and security mechanisms.</p>
              </div>

              <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-2">
                <span className="text-amber-400 font-bold text-xs">4. Storj — A Peer-to-Peer Cloud Storage Network</span>
                <p className="text-[11px] text-slate-400">Shawn Wilkinson et al.</p>
                <p className="text-[11px] text-slate-300">Details client-side encryption and erasure coding to distribute file pieces resilience across untrusted nodes.</p>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
