import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import WalletModal from '../components/WalletModal';
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  Coins,
  History,
  CheckCircle2,
  Copy
} from 'lucide-react';

export default function WalletPage() {
  const { wallet } = useApp();
  const [modalMode, setModalMode] = useState(null); // 'deposit' or 'withdraw'
  const [filterType, setFilterType] = useState('All');
  const [copiedAddr, setCopiedAddr] = useState(false);

  const copyAddr = () => {
    navigator.clipboard.writeText(wallet.walletAddress);
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 2000);
  };

  const filteredTx = wallet.transactions.filter((tx) => {
    if (filterType === 'All') return true;
    return tx.type.toLowerCase().includes(filterType.toLowerCase());
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-purple-400 font-mono text-xs font-bold uppercase tracking-wider">Non-Custodial Escrow</span>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            Decentralized Wallet Escrow
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Deposit crypto funds or withdraw earnings using smart contracts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setModalMode('deposit')}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-glow-purple transition-all"
          >
            <ArrowDownLeft className="w-4 h-4 text-emerald-400" /> Deposit Funds
          </button>

          <button
            onClick={() => setModalMode('withdraw')}
            className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
          >
            <ArrowUpRight className="w-4 h-4 text-purple-300" /> Withdraw Earnings
          </button>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Escrow Balance */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/30 space-y-4 bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-950 relative overflow-hidden shadow-2xl">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase">
            <span>Primary USD Escrow</span>
            <Wallet className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-4xl sm:text-5xl font-extrabold text-white font-mono">
            ${wallet.balanceUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-white/10 font-mono">
            <span>Connected Network:</span>
            <span className="text-purple-300 font-bold">{wallet.network}</span>
          </div>
        </div>

        {/* NS Protocol Token Balance */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase">
            <span>NodeShare ($NS) Tokens</span>
            <Coins className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-4xl sm:text-5xl font-extrabold text-amber-300 font-mono">
            {wallet.balanceNS.toLocaleString('en-US', { minimumFractionDigits: 2 })} <span className="text-xs text-slate-400 font-normal">NS</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-white/10 font-mono">
            <span>Staking Yield Bonus:</span>
            <span className="text-emerald-400 font-bold">+12.4% APY</span>
          </div>
        </div>

        {/* Connected Wallet Info */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase">
            <span>Web3 Wallet Connection</span>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1 font-mono text-xs">
            <div className="text-slate-400 text-[10px]">Connected Address</div>
            <div className="flex items-center justify-between font-bold text-white">
              <span>{wallet.walletAddress}</span>
              <button onClick={copyAddr} className="text-purple-400 hover:text-purple-300">
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            {copiedAddr && <span className="text-[10px] text-emerald-400">Address copied!</span>}
          </div>

          <div className="flex items-center justify-between text-xs text-emerald-400 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Escrow Contract Verified
            </span>
            <a href="https://etherscan.io" target="_blank" rel="noreferrer" className="underline text-slate-400 hover:text-white flex items-center gap-1">
              Audit <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>

      {/* Transaction History Log Table */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <History className="w-5 h-5 text-purple-400" /> Transaction History Log
            </h3>
            <p className="text-xs text-slate-400">Deposits, payouts, rental charges, and refunds</p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10 text-xs">
            {['All', 'Deposit', 'Rental Charge', 'Payout'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  filterType === type ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Asset</th>
                <th className="py-3 px-4">TX Hash</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredTx.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold text-white">{tx.id}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                        tx.amount > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500/20 text-purple-300'
                      }`}
                    >
                      {tx.type}
                    </span>
                  </td>
                  <td className={`py-4 px-4 font-bold ${tx.amount > 0 ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {tx.amount > 0 ? `+$${tx.amount.toFixed(2)}` : `-$${Math.abs(tx.amount).toFixed(2)}`}
                  </td>
                  <td className="py-4 px-4 text-slate-300">{tx.asset}</td>
                  <td className="py-4 px-4 text-purple-400 hover:underline cursor-pointer">{tx.txHash}</td>
                  <td className="py-4 px-4 text-slate-400">{tx.date}</td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-emerald-400 font-bold flex items-center justify-end gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalMode && (
        <WalletModal mode={modalMode} onClose={() => setModalMode(null)} />
      )}

    </div>
  );
}
