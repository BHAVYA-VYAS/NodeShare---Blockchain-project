import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Cpu,
  Sun,
  Moon,
  Bell,
  Wallet,
  LogOut,
  Menu,
  X,
  Shield,
  BarChart3,
  Grid,
  Info,
  Mail,
  ChevronDown,
  RefreshCw,
  TrendingUp,
  Activity,
  HardDrive,
  BookOpen
} from 'lucide-react';
import NotificationCenter from './NotificationCenter';
import ArchitectureModal from './ArchitectureModal';
import EthereumModal from './EthereumModal';

export default function Navbar() {
  const { theme, toggleTheme, user, logoutUser, wallet, notifications, cryptoPrices, refreshRealData, loadingNodes } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [archModalOpen, setArchModalOpen] = useState(false);
  const [ethModalOpen, setEthModalOpen] = useState(false);

  const unreadCount = notifications.filter(n => n.unread).length;
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Compute Marketplace', path: '/marketplace', icon: Grid },
    { name: 'Storage Vault', path: '/storage', icon: HardDrive },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#080b14]/90 border-b border-white/10 transition-colors duration-300">
      
      {/* Live Crypto Price Ticker Bar */}
      <div className="bg-gradient-to-r from-blue-950/60 via-purple-950/60 to-slate-950 border-b border-white/5 py-1 px-4 text-[11px] font-mono text-slate-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-4">
          
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-bold tracking-wider uppercase text-[10px]">
              LIVE DePIN API FEED
            </span>
            <span className="text-slate-500">|</span>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div>
              FIL: <strong className="text-cyan-300">${cryptoPrices.filecoin?.usd?.toFixed(2) || '3.85'}</strong>
              <span className={`ml-1 text-[10px] ${cryptoPrices.filecoin?.usd_24h_change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                ({cryptoPrices.filecoin?.usd_24h_change >= 0 ? '+' : ''}{cryptoPrices.filecoin?.usd_24h_change?.toFixed(1)}%)
              </span>
            </div>

            <div>
              ETH: <strong className="text-white">${cryptoPrices.ethereum?.usd?.toLocaleString() || '1,900.50'}</strong>
              <span className={`ml-1 text-[10px] ${cryptoPrices.ethereum?.usd_24h_change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                ({cryptoPrices.ethereum?.usd_24h_change >= 0 ? '+' : ''}{cryptoPrices.ethereum?.usd_24h_change?.toFixed(1)}%)
              </span>
            </div>

            <div>
              SOL: <strong className="text-white">${cryptoPrices.solana?.usd?.toLocaleString() || '145.20'}</strong>
              <span className={`ml-1 text-[10px] ${cryptoPrices.solana?.usd_24h_change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                ({cryptoPrices.solana?.usd_24h_change >= 0 ? '+' : ''}{cryptoPrices.solana?.usd_24h_change?.toFixed(1)}%)
              </span>
            </div>

            <div>
              BTC: <strong className="text-white">${cryptoPrices.bitcoin?.usd?.toLocaleString() || '68,400'}</strong>
            </div>

            <div>
              USDC: <strong className="text-emerald-300">${cryptoPrices['usd-coin']?.usd || '1.00'}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={refreshRealData}
              disabled={loadingNodes}
              className="text-[10px] text-purple-300 hover:text-white flex items-center gap-1 bg-purple-500/20 px-2 py-0.5 rounded border border-purple-500/30"
              title="Sync Live Web APIs"
            >
              <RefreshCw className={`w-3 h-3 ${loadingNodes ? 'animate-spin' : ''}`} />
              <span>{loadingNodes ? 'Syncing...' : 'Sync Live Rates'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 p-0.5 shadow-glow-purple group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0a0d18] rounded-[10px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
                Node<span className="text-gradient-primary">Share</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                  LIVE API
                </span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">DECENTRALIZED COMPUTE</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 p-1.5 rounded-2xl backdrop-blur-md">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Auth */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Theme Switcher */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
              title="Toggle Light/Dark Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>

            {/* Notifications Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <NotificationCenter onClose={() => setShowNotifications(false)} />
              )}
            </div>

            {/* Architecture & Viva Blueprint Modal Trigger */}
            <button
              onClick={() => setArchModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 font-mono text-xs font-bold transition-all shadow-glow-purple"
              title="View Architecture & Viva Defense Blueprint"
            >
              <BookOpen className="w-4 h-4 text-purple-400 animate-pulse" />
              <span>Viva Blueprint</span>
            </button>

            {/* Ethereum EVM Smart Contract Modal Trigger */}
            <button
              onClick={() => setEthModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 font-mono text-xs font-bold transition-all hover:scale-105"
              title="View Ethereum EVM Smart Contract (NodeShareEscrow.sol)"
            >
              <Shield className="w-4 h-4 text-blue-400" />
              <span>Ethereum EVM</span>
            </button>

            {/* Wallet Quick Balance Button */}
            <Link
              to="/wallet"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-purple-500/30 hover:border-purple-500/60 text-slate-200 transition-all duration-300 hover:shadow-glow-purple group"
            >
              <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <Wallet className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-400 leading-tight">Escrow Balance</span>
                <span className="text-xs font-bold text-white font-mono">${wallet.balanceUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </Link>

            {/* User Dropdown / Auth State */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-colors"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-lg object-cover ring-2 ring-purple-500/50"
                  />
                  <span className="text-sm font-medium max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdown && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel p-2 shadow-2xl z-50 border border-white/15 animate-in fade-in slide-in-from-top-2">
                    <div className="px-3 py-2 border-b border-white/10 mb-1">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-bold text-white truncate">{user.email}</p>
                      <span className="mt-1 inline-block text-[10px] font-mono uppercase font-semibold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                        {user.role} Account
                      </span>
                    </div>

                    <Link
                      to="/client-dashboard"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      Client Dashboard
                    </Link>

                    <Link
                      to="/provider-dashboard"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      Provider Dashboard
                    </Link>

                    <Link
                      to="/admin"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      Admin Panel
                    </Link>

                    <div className="border-t border-white/10 my-1" />

                    <button
                      onClick={() => {
                        logoutUser();
                        setUserDropdown(false);
                        navigate('/auth');
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-rose-400 hover:bg-rose-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm shadow-glow-purple"
              >
                Sign In
              </Link>
            )}

          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 glass-panel px-4 py-6 space-y-4">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium ${
                    isActive(link.path)
                      ? 'bg-purple-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2">
            <Link
              to="/wallet"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-purple-900/30 border border-purple-500/30 text-white text-sm"
            >
              <span className="flex items-center gap-2"><Wallet className="w-4 h-4 text-purple-400" /> Balance</span>
              <span className="font-bold font-mono text-purple-300">${wallet.balanceUSD.toFixed(2)}</span>
            </Link>
          </div>
        </div>
      )}

      {/* Architecture & Viva Modal */}
      <ArchitectureModal
        isOpen={archModalOpen}
        onClose={() => setArchModalOpen(false)}
      />

      {/* Ethereum EVM Smart Contract Modal */}
      <EthereumModal
        isOpen={ethModalOpen}
        onClose={() => setEthModalOpen(false)}
      />
    </header>
  );
}
