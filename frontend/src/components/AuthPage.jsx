import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Cpu, Shield, Wallet, Lock, Mail, ArrowRight, Github, CheckCircle2 } from 'lucide-react';

export default function AuthPage() {
  const { loginUser } = useApp();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('satoshi@nodeshare.io');
  const [password, setPassword] = useState('••••••••••••');
  const [accountType, setAccountType] = useState('client');
  const [loading, setLoading] = useState(false);
  const [resetModal, setResetModal] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      loginUser({
        id: `u-${Date.now()}`,
        name: email.split('@')[0] || 'NodeShare User',
        email: email,
        role: accountType,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        walletConnected: true,
        walletAddress: '0x7F89...3A91'
      });
      setLoading(false);
      if (accountType === 'provider') navigate('/provider-dashboard');
      else if (accountType === 'admin') navigate('/admin');
      else navigate('/client-dashboard');
    }, 600);
  };

  const handleQuickDemo = (role) => {
    loginUser({
      id: `demo-${role}`,
      name: role === 'provider' ? 'Quantum_Provider' : role === 'admin' ? 'SuperAdmin' : 'Satoshi_Dev',
      email: `${role}@nodeshare.io`,
      role: role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      walletConnected: true,
      walletAddress: '0x7F89...3A91'
    });
    if (role === 'provider') navigate('/provider-dashboard');
    else if (role === 'admin') navigate('/admin');
    else navigate('/client-dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      
      <div className="glass-panel rounded-3xl p-8 border border-white/15 shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Logo Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-glow-purple mx-auto">
            <div className="w-full h-full bg-[#0a0d18] rounded-[14px] flex items-center justify-center">
              <Cpu className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            {isLogin ? 'Welcome Back to NodeShare' : 'Create DePIN Account'}
          </h1>
          <p className="text-xs text-slate-400">
            {isLogin ? 'Sign in to access your compute instances & earnings' : 'Start renting or hosting GPU nodes in 30 seconds'}
          </p>
        </div>

        {/* Quick Demo Switcher Bar */}
        <div className="p-3 rounded-2xl bg-purple-950/30 border border-purple-500/20 space-y-2">
          <div className="text-[10px] uppercase font-mono text-purple-300 font-bold text-center">⚡ Quick Demo One-Click Login</div>
          <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
            <button
              onClick={() => handleQuickDemo('client')}
              className="py-1.5 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/30"
            >
              Client
            </button>
            <button
              onClick={() => handleQuickDemo('provider')}
              className="py-1.5 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 text-purple-300 border border-purple-500/30"
            >
              Provider
            </button>
            <button
              onClick={() => handleQuickDemo('admin')}
              className="py-1.5 rounded-lg bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 border border-amber-500/30"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 text-xs font-bold">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-xl transition-all ${
              isLogin ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-xl transition-all ${
              !isLogin ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {!isLogin && (
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Account Persona</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAccountType('client')}
                  className={`py-2 rounded-xl border text-center font-bold ${
                    accountType === 'client'
                      ? 'bg-blue-600/40 border-blue-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  Renter / Developer
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType('provider')}
                  className={`py-2 rounded-xl border text-center font-bold ${
                    accountType === 'provider'
                      ? 'bg-purple-600/40 border-purple-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  Hardware Provider
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                placeholder="name@domain.com"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-slate-300 font-semibold">Password</label>
              {isLogin && (
                <button
                  type="button"
                  onClick={() => setResetModal(true)}
                  className="text-[11px] text-purple-400 hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-glow-purple flex items-center justify-center gap-2 transition-all"
          >
            {loading ? 'Authenticating...' : isLogin ? 'Sign In to Account' : 'Complete Registration'}
          </button>
        </form>

        {/* Social / Web3 Login divider */}
        <div className="relative my-4 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
          <span className="relative px-3 bg-[#0c1020] text-[10px] text-slate-400 uppercase font-mono">Or Connect With</span>
        </div>

        <button
          onClick={() => handleQuickDemo('client')}
          className="w-full py-2.5 rounded-xl bg-purple-900/30 hover:bg-purple-900/50 border border-purple-500/30 text-purple-300 font-bold text-xs flex items-center justify-center gap-2"
        >
          <Wallet className="w-4 h-4" /> Web3 MetaMask / Phantom Wallet
        </button>

      </div>

      {/* Forgot Password Modal */}
      {resetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-sm rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Reset Password</h3>
            {resetSent ? (
              <div className="text-center space-y-3 py-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <p className="text-xs text-slate-300">Password reset link sent to {email}!</p>
                <button
                  onClick={() => { setResetModal(false); setResetSent(false); }}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <p className="text-slate-300">Enter your account email to receive a password reset link.</p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
                />
                <div className="flex gap-2">
                  <button onClick={() => setResetModal(false)} className="flex-1 py-2 rounded-xl bg-white/10 text-white font-bold">
                    Cancel
                  </button>
                  <button onClick={() => setResetSent(true)} className="flex-1 py-2 rounded-xl bg-purple-600 text-white font-bold">
                    Send Link
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
