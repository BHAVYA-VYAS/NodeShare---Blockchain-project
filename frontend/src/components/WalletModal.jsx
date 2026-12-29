import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Wallet, ArrowUpRight, ArrowDownLeft, CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';

export default function WalletModal({ mode = 'deposit', onClose }) {
  const { depositFunds, withdrawFunds, wallet } = useApp();
  const [activeTab, setActiveTab] = useState(mode); // deposit or withdraw
  const [amount, setAmount] = useState('100');
  const [asset, setAsset] = useState('USDC');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    const val = parseFloat(amount);

    if (activeTab === 'deposit') {
      const res = await depositFunds(val, asset);
      setLoading(false);
      if (res.success) {
        setMessage(res.message);
        setTimeout(() => onClose(), 1500);
      } else {
        setError(res.message);
      }
    } else {
      const res = await withdrawFunds(val);
      setLoading(false);
      if (res.success) {
        setMessage(res.message);
        setTimeout(() => onClose(), 1500);
      } else {
        setError(res.message);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-md rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl relative overflow-hidden">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tab Header */}
        <div className="flex bg-white/5 p-1 rounded-2xl mb-6 border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('deposit')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              activeTab === 'deposit'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ArrowDownLeft className="w-4 h-4 text-emerald-400" /> Deposit
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('withdraw')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              activeTab === 'withdraw'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4 text-purple-300" /> Withdraw
          </button>
        </div>

        {message ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-white">{message}</h3>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex justify-between items-center text-xs text-slate-300">
              <span>Current Available Balance</span>
              <span className="font-mono font-bold text-purple-300 text-sm">${wallet.balanceUSD.toFixed(2)} USD</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Amount ({activeTab === 'deposit' ? 'to Deposit' : 'to Withdraw'})
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-slate-400 font-mono text-lg">$</span>
                <input
                  type="number"
                  step="5"
                  required
                  min="5"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-mono text-xl font-bold focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            {activeTab === 'deposit' && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Select Payment Asset
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['USDC', 'USDT', 'ETH / SOL'].map((coin) => (
                    <button
                      key={coin}
                      type="button"
                      onClick={() => setAsset(coin)}
                      className={`py-2 rounded-xl text-xs font-mono font-bold border transition-colors ${
                        asset === coin
                          ? 'bg-purple-600/40 border-purple-500 text-white'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      {coin}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-glow-purple transition-all"
            >
              {loading ? 'Processing Transaction...' : activeTab === 'deposit' ? `Deposit $${amount}` : `Withdraw $${amount}`}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Protected by Smart Contract Escrow</span>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
