import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Zap, Wallet, ShieldCheck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RentModal({ node, onClose }) {
  const { wallet, rentNode } = useApp();
  const navigate = useNavigate();
  const [hours, setHours] = useState(6);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rentSuccess, setRentSuccess] = useState(null);

  if (!node) return null;

  const totalCost = (node.pricePerHour * hours).toFixed(2);
  const hasEnoughBalance = wallet.balanceUSD >= parseFloat(totalCost);

  const handleConfirmRent = async () => {
    if (!hasEnoughBalance) {
      setErrorMsg("Insufficient wallet balance. Please top up your wallet.");
      return;
    }

    setLoading(true);
    setErrorMsg('');
    const res = await rentNode(node.id, hours);
    setLoading(false);

    if (res.success) {
      setRentSuccess(res.rental);
    } else {
      setErrorMsg(res.message || "Failed to rent node.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl relative overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!rentSuccess ? (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">Deploy & Rent Node</h3>
                <p className="text-xs text-slate-400">Instant isolated Docker/KVM container setup</p>
              </div>
            </div>

            {/* Node Info Summary */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 space-y-2">
              <h4 className="font-bold text-white text-sm">{node.title}</h4>
              <div className="flex items-center gap-4 text-xs text-slate-300 font-mono">
                <span>GPU: <strong className="text-purple-300">{node.gpu}</strong></span>
                <span>RAM: <strong>{node.ram}</strong></span>
              </div>
              <div className="text-xs text-slate-400">
                Provider: <strong className="text-slate-200">{node.provider.name}</strong> ({node.region})
              </div>
            </div>

            {/* Hour Selector */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-400" /> Rental Duration
                </span>
                <span className="text-purple-300 font-mono font-bold text-sm">{hours} Hours</span>
              </div>

              <input
                type="range"
                min="1"
                max="72"
                value={hours}
                onChange={(e) => setHours(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />

              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>1 hr</span>
                <span>24 hrs</span>
                <span>48 hrs</span>
                <span>72 hrs</span>
              </div>
            </div>

            {/* Pricing Breakdown */}
            <div className="glass-card rounded-2xl p-4 border border-white/10 mb-6 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-300">
                <span>Rate per hour</span>
                <span className="text-white">${node.pricePerHour.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Ethereum Gas Fee (Sepolia EVM)</span>
                <span className="text-emerald-400">0.00012 ETH (~$0.23)</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-bold">
                <span className="text-white">Total Escrow Lock</span>
                <div className="text-right">
                  <div className="text-lg font-extrabold text-purple-300 font-mono">${totalCost} USD</div>
                  <div className="text-[11px] text-cyan-300 font-mono font-bold">
                    Ξ {(parseFloat(totalCost) / (cryptoPrices?.ethereum?.usd || 1900.50)).toFixed(5)} ETH
                  </div>
                </div>
              </div>
            </div>

            {/* Wallet Balance Status & Network */}
            <div className="space-y-2 mb-6 font-mono text-xs">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-purple-950/30 border border-purple-500/20">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Wallet className="w-4 h-4 text-purple-400" /> EVM Wallet Balance
                </span>
                <span className={`font-bold ${hasEnoughBalance ? 'text-emerald-400' : 'text-rose-400'}`}>
                  ${wallet.balanceUSD.toFixed(2)} USD (Ξ {(wallet.balanceUSD / (cryptoPrices?.ethereum?.usd || 1900.50)).toFixed(4)} ETH)
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                <span>Web3 Provider: <strong className="text-purple-300">MetaMask / Ethers.js</strong></span>
                <span>Network: <strong className="text-cyan-300">Ethereum Mainnet / Sepolia</strong></span>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 mb-4">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Confirm CTA */}
            <button
              disabled={loading || !hasEnoughBalance}
              onClick={handleConfirmRent}
              className={`w-full py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-glow-purple ${
                hasEnoughBalance
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Allocating Container...
                </div>
              ) : (
                <>Confirm & Provision Node (${totalCost})</>
              )}
            </button>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-4 space-y-5 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-cyan">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white">Node Successfully Provisioned!</h3>
              <p className="text-xs text-slate-300 mt-1">Your container is ready with root SSH & Jupyter access.</p>
            </div>

            <div className="glass-card rounded-2xl p-4 border border-white/10 text-left text-xs font-mono space-y-2 bg-black/40">
              <div className="text-slate-400">IP Host: <span className="text-white font-bold">{rentSuccess.ipAddress}</span></div>
              <div className="text-slate-400">SSH Port: <span className="text-purple-300 font-bold">{rentSuccess.sshPort}</span></div>
              <div className="text-slate-400">Jupyter Access: <span className="text-blue-400 underline truncate block">{rentSuccess.jupyterUrl}</span></div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  navigate('/client-dashboard');
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-xs shadow-glow-purple"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
