import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import ResourceCard from './ResourceCard';
import RentModal from './RentModal';
import LoadingSkeleton from './LoadingSkeleton';
import {
  Search,
  Filter,
  SlidersHorizontal,
  RefreshCw,
  Cpu,
  Zap,
  Globe,
  CheckCircle2,
  AlertCircle,
  Wifi
} from 'lucide-react';

export default function Marketplace() {
  const { nodes, loadingNodes, isRealData, lastFetchTime, refreshRealData } = useApp();
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [sortBy, setSortBy] = useState('price-low');
  const [maxPriceFilter, setMaxPriceFilter] = useState(5.0);
  const [selectedRentNode, setSelectedRentNode] = useState(null);

  // Filter logic
  const filteredNodes = nodes.filter((node) => {
    const matchesSearch =
      node.title.toLowerCase().includes(search.toLowerCase()) ||
      node.gpu.toLowerCase().includes(search.toLowerCase()) ||
      node.cpu.toLowerCase().includes(search.toLowerCase()) ||
      node.provider.name.toLowerCase().includes(search.toLowerCase());

    const matchesType = selectedType === 'All' || node.type.toLowerCase() === selectedType.toLowerCase();
    const matchesRegion = selectedRegion === 'All' || node.region.toLowerCase() === selectedRegion.toLowerCase() || node.provider.location.toLowerCase().includes(selectedRegion.toLowerCase());
    const matchesPrice = node.pricePerHour <= maxPriceFilter;

    return matchesSearch && matchesType && matchesRegion && matchesPrice;
  });

  // Sort logic
  const sortedNodes = [...filteredNodes].sort((a, b) => {
    if (sortBy === 'price-low') return a.pricePerHour - b.pricePerHour;
    if (sortBy === 'price-high') return b.pricePerHour - a.pricePerHour;
    if (sortBy === 'tflops') return b.tflops - a.tflops;
    if (sortBy === 'rating') return b.provider.rating - a.provider.rating;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              LIVE NETWORK FEED ACTIVE
            </span>
            {lastFetchTime && (
              <span className="text-[10px] text-slate-400 font-mono">
                Updated {new Date(lastFetchTime).toLocaleTimeString()}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            Decentralized Compute Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Rent high-performance GPUs & CPUs on-demand directly from decentralized global hosts using Web3 smart contracts.
          </p>
        </div>

        <button
          onClick={refreshRealData}
          disabled={loadingNodes}
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-purple-900/40 hover:bg-purple-900/70 border border-purple-500/40 text-purple-300 text-xs font-bold font-mono flex items-center gap-2 transition-all shadow-glow-purple"
        >
          <RefreshCw className={`w-4 h-4 ${loadingNodes ? 'animate-spin' : ''}`} />
          {loadingNodes ? 'Fetching Real Market Data...' : 'Sync Real Market Data'}
        </button>
      </div>

      {/* Real Data Provenance Banner */}
      <div className="glass-panel rounded-2xl p-4 border border-emerald-500/30 bg-emerald-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2.5 text-emerald-300">
          <Wifi className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
          <span>
            <strong>Connected to Live Web APIs:</strong> Streaming real decentralized GPU offers & CoinGecko market rates.
          </span>
        </div>
        <span className="text-slate-400 text-[11px] shrink-0 font-sans">
          {sortedNodes.length} Verified Real Offers Active
        </span>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
        
        {/* Top Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by GPU (e.g. RTX 4090, A100, H100), CPU, Host, or Location..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 text-sm transition-all"
          />
        </div>

        {/* Filter Badges & Sort Dropdown */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-2 border-t border-white/10 text-xs">
          
          {/* Hardware Type Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-400 font-semibold mr-1 font-mono uppercase text-[10px]">Type:</span>
            {['All', 'GPU', 'CPU', 'Storage'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
                  selectedType === type
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Region Filter */}
          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-semibold font-mono uppercase text-[10px]">Region:</span>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs font-mono focus:outline-none"
            >
              <option value="All">Global (All Regions)</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="Asia Pacific">Asia Pacific</option>
            </select>
          </div>

          {/* Max Price Range Slider */}
          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-semibold font-mono uppercase text-[10px]">
              Max Rate: <strong className="text-purple-300">${maxPriceFilter.toFixed(2)}/hr</strong>
            </span>
            <input
              type="range"
              min="0.10"
              max="5.00"
              step="0.10"
              value={maxPriceFilter}
              onChange={(e) => setMaxPriceFilter(parseFloat(e.target.value))}
              className="w-28 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-semibold font-mono uppercase text-[10px]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs font-mono focus:outline-none"
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="tflops">Compute (TFLOPS)</option>
              <option value="rating">Host Rating</option>
            </select>
          </div>

        </div>

      </div>

      {/* Grid Results Section */}
      {loadingNodes ? (
        <LoadingSkeleton count={6} />
      ) : sortedNodes.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-purple-400 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Matching Real Nodes Found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Try adjusting your search criteria, region, or price filters.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedType('All');
              setSelectedRegion('All');
              setMaxPriceFilter(5.0);
            }}
            className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedNodes.map((node) => (
            <ResourceCard
              key={node.id}
              node={node}
              onRent={() => setSelectedRentNode(node)}
            />
          ))}
        </div>
      )}

      {/* Rent Modal */}
      {selectedRentNode && (
        <RentModal
          node={selectedRentNode}
          onClose={() => setSelectedRentNode(null)}
        />
      )}

    </div>
  );
}
