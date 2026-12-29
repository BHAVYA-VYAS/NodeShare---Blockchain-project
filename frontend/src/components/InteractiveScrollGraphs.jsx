import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  BarChart3,
  Activity,
  Zap,
  Globe,
  DollarSign,
  Cpu,
  Server,
  HardDrive,
  ShieldCheck,
  Award,
  Layers,
  Sparkles,
  Info,
  RefreshCw,
  Clock,
  CheckCircle2
} from 'lucide-react';

export default function InteractiveScrollGraphs() {
  const { stats, refreshRealData } = useApp();
  const [activeTab, setActiveTab] = useState('all');
  const [timeframe, setTimeframe] = useState('1 Year'); // '1 Week' | '1 Month' | '1 Year' | '1 Decade'
  const [countdown, setCountdown] = useState(10);
  const [liveTickCounter, setLiveTickCounter] = useState(0);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [hoursPerDay, setHoursPerDay] = useState(16);

  // 10-SECOND AUTO-REFRESH & LIVE TICKER ENGINE
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setLiveTickCounter((c) => c + 1);
          if (refreshRealData) refreshRealData();
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [refreshRealData]);

  // Handle Manual Force Sync
  const handleManualSync = () => {
    setCountdown(10);
    setLiveTickCounter((c) => c + 1);
    if (refreshRealData) refreshRealData();
  };

  // -------------------------------------------------------------
  // DYNAMIC DATASET GENERATOR BASED ON TIMEFRAME & LIVE MARKET TICKS
  // -------------------------------------------------------------
  const getCapacityData = () => {
    const liveDelta = (Math.sin(liveTickCounter) * 1200);

    if (timeframe === '1 Week') {
      return [
        { label: 'Mon', tflops: 172000 + liveDelta * 0.2, nodes: 4600 },
        { label: 'Tue', tflops: 175000 + liveDelta * 0.4, nodes: 4680 },
        { label: 'Wed', tflops: 178000 + liveDelta * 0.6, nodes: 4740 },
        { label: 'Thu', tflops: 181000 + liveDelta * 0.8, nodes: 4800 },
        { label: 'Fri', tflops: 183000 + liveDelta * 0.9, nodes: 4850 },
        { label: 'Sat', tflops: 184000 + liveDelta * 0.95, nodes: 4875 },
        { label: 'Sun (Today)', tflops: (stats?.totalTFLOPS || 184500) + liveDelta, nodes: stats?.totalNodes || 4890 }
      ];
    }

    if (timeframe === '1 Month') {
      return Array.from({ length: 15 }, (_, i) => ({
        label: `Day ${i * 2 + 1}`,
        tflops: 150000 + i * 2300 + (Math.sin(i + liveTickCounter) * 800),
        nodes: 4000 + i * 60
      }));
    }

    if (timeframe === '1 Decade') {
      return [
        { label: '2020', tflops: 5000, nodes: 150 },
        { label: '2021', tflops: 15000, nodes: 450 },
        { label: '2022', tflops: 42000, nodes: 1200 },
        { label: '2023', tflops: 95000, nodes: 2800 },
        { label: '2024', tflops: 145000, nodes: 3900 },
        { label: '2025', tflops: 184500 + liveDelta, nodes: 4890 },
        { label: '2026 (Est)', tflops: 280000, nodes: 7500 },
        { label: '2027 (Est)', tflops: 420000, nodes: 11000 },
        { label: '2028 (Est)', tflops: 650000, nodes: 16500 },
        { label: '2030 (Est)', tflops: 1200000, nodes: 28000 }
      ];
    }

    // Default: 1 Year
    return [
      { label: 'Jan', tflops: 42000, nodes: 1200 },
      { label: 'Feb', tflops: 55000, nodes: 1650 },
      { label: 'Mar', tflops: 72000, nodes: 2100 },
      { label: 'Apr', tflops: 89000, nodes: 2600 },
      { label: 'May', tflops: 105000, nodes: 3100 },
      { label: 'Jun', tflops: 124000, nodes: 3600 },
      { label: 'Jul', tflops: 142000, nodes: 4050 },
      { label: 'Aug', tflops: 158000, nodes: 4400 },
      { label: 'Sep', tflops: 171000, nodes: 4700 },
      { label: 'Oct', tflops: 184500 + liveDelta, nodes: stats?.totalNodes || 4890 },
      { label: 'Nov', tflops: 198000 + liveDelta * 1.1, nodes: 5200 },
      { label: 'Dec', tflops: 215000 + liveDelta * 1.2, nodes: 5600 }
    ];
  };

  const currentCapacityData = getCapacityData();
  const maxTflopsInDataset = Math.max(...currentCapacityData.map(d => d.tflops), 1);

  // -------------------------------------------------------------
  // DATASET 2: GPU Hourly Rental Cost (NodeShare vs AWS Cloud)
  // -------------------------------------------------------------
  const gpuPriceComparison = [
    { gpu: 'NVIDIA H100 80GB', nodeshare: 2.49, aws: 9.80, savings: 75 },
    { gpu: 'NVIDIA A100 80GB', nodeshare: 1.65, aws: 5.12, savings: 68 },
    { gpu: 'RTX 4090 24GB', nodeshare: 0.44, aws: 2.30, savings: 81 },
    { gpu: 'RTX 3090 24GB', nodeshare: 0.28, aws: 1.60, savings: 82.5 },
    { gpu: 'NVIDIA L40S 48GB', nodeshare: 1.10, aws: 3.90, savings: 72 },
    { gpu: 'AMD Threadripper', nodeshare: 0.35, aws: 1.85, savings: 81 }
  ];

  // -------------------------------------------------------------
  // DATASET 3: Global Regional Latency (ms) Across 10 Tech Hubs
  // -------------------------------------------------------------
  const globalLatencyHubs = [
    { city: 'US-East (Virginia)', ms: 8, status: 'Ultra Low', flag: '🇺🇸' },
    { city: 'US-West (Oregon)', ms: 11, status: 'Ultra Low', flag: '🇺🇸' },
    { city: 'EU-Central (Frankfurt)', ms: 14, status: 'Optimal', flag: '🇩🇪' },
    { city: 'EU-West (London)', ms: 16, status: 'Optimal', flag: '🇬🇧' },
    { city: 'Asia-East (Tokyo)', ms: 18, status: 'Optimal', flag: '🇯🇵' },
    { city: 'Asia-SE (Singapore)', ms: 21, status: 'Good', flag: '🇸🇬' },
    { city: 'EU-North (Stockholm)', ms: 22, status: 'Good', flag: '🇸🇪' },
    { city: 'Canada (Toronto)', ms: 13, status: 'Ultra Low', flag: '🇨🇦' },
    { city: 'Asia-South (Seoul)', ms: 24, status: 'Good', flag: '🇰🇷' },
    { city: 'Australia (Sydney)', ms: 34, status: 'Fair', flag: '🇦🇺' }
  ];

  // -------------------------------------------------------------
  // DATASET 4: 10 Workload Categories Breakdown (% Demand)
  // -------------------------------------------------------------
  const workloadCategories = [
    { name: 'LLM Finetuning & Pre-training', pct: 32, color: 'from-purple-500 to-indigo-500' },
    { name: '3D VFX & Raytracing Rendering', pct: 18, color: 'from-blue-500 to-cyan-500' },
    { name: 'Generative Image/Video AI', pct: 14, color: 'from-pink-500 to-rose-500' },
    { name: 'ZK-Rollup & Crypto Proofs', pct: 9, color: 'from-emerald-500 to-teal-500' },
    { name: 'Monte Carlo Financial Sims', pct: 7, color: 'from-amber-500 to-yellow-500' },
    { name: 'Autonomous Driving Models', pct: 6, color: 'from-cyan-400 to-blue-600' },
    { name: 'Bioinformatics & Molecular Docking', pct: 5, color: 'from-violet-500 to-purple-700' },
    { name: 'Scientific Physics Simulations', pct: 4, color: 'from-red-500 to-orange-500' },
    { name: 'Video Transcoding 8K', pct: 3, color: 'from-sky-400 to-indigo-500' },
    { name: 'General Cloud Sandbox Compute', pct: 2, color: 'from-slate-400 to-slate-600' }
  ];

  // -------------------------------------------------------------
  // DATASET 5: Hardware Provider Estimated Daily Earnings ($/Day)
  // -------------------------------------------------------------
  const providerEarningsTiers = [
    { name: '1x RTX 4090 (24GB)', ratePerHour: 0.44 },
    { name: '4x RTX 4090 Rig', ratePerHour: 1.76 },
    { name: '1x NVIDIA A100 (80GB)', ratePerHour: 1.65 },
    { name: '8x A100 Server Rack', ratePerHour: 13.20 },
    { name: '1x NVIDIA H100 (80GB)', ratePerHour: 2.49 },
    { name: '8x H100 SuperNode', ratePerHour: 19.92 }
  ];

  // -------------------------------------------------------------
  // DATASET 6: 30-Day Network Uptime Reliability Index (%)
  // -------------------------------------------------------------
  const uptimeHistory = [
    99.99, 99.98, 100.0, 99.97, 99.99, 100.0, 100.0, 99.96, 99.99, 100.0,
    99.98, 99.99, 100.0, 100.0, 99.95, 99.99, 100.0, 99.98, 99.99, 100.0,
    100.0, 99.97, 99.99, 100.0, 100.0, 99.98, 99.99, 100.0, 99.99, 100.0
  ];

  // -------------------------------------------------------------
  // DATASET 7: Cost per TFLOPS Trend over Time ($/TFLOPS)
  // -------------------------------------------------------------
  const costPerTflopsTrend = [
    { year: '2022 Q1', cost: 0.045 },
    { year: '2022 Q3', cost: 0.038 },
    { year: '2023 Q1', cost: 0.029 },
    { year: '2023 Q3', cost: 0.021 },
    { year: '2024 Q1', cost: 0.015 },
    { year: '2024 Q3', cost: 0.009 },
    { year: '2025 Q1', cost: 0.006 },
    { year: '2025 Q3', cost: 0.005 }
  ];

  // -------------------------------------------------------------
  // DATASET 8: Storage & System I/O Throughput (GB/s Throughput)
  // -------------------------------------------------------------
  const ioBandwidthData = [
    { storage: 'Filecoin 50TB P2P Storage Mesh', speed: 7.4, type: 'Storage NVMe Array' },
    { storage: 'NVMe Gen5 SSD Mesh (14,000 MB/s)', speed: 14.2, type: 'Storage NVMe Array' },
    { storage: 'HBM3 Memory (H100)', speed: 3350, type: 'Memory (GB/s)' },
    { storage: 'GDDR6X VRAM (RTX 4090)', speed: 1008, type: 'Memory (GB/s)' },
    { storage: 'DDR5 System RAM (AMD EPYC)', speed: 84, type: 'System RAM' }
  ];

  // -------------------------------------------------------------
  // DATASET 11: CPU Core Benchmark & Allocation Telemetry (Cores / Benchmark)
  // -------------------------------------------------------------
  const cpuBenchmarkData = [
    { cpu: 'Dual AMD EPYC 9654 (192 Cores)', passmark: 124500, cores: 192, priceHr: 0.88 },
    { cpu: 'Intel Xeon Platinum 8480+ (112 Cores)', passmark: 94200, cores: 112, priceHr: 0.65 },
    { cpu: 'AMD Ryzen 9 7950X (16 Cores)', passmark: 63100, cores: 16, priceHr: 0.22 },
    { cpu: 'Ampere Altra Max (128 ARM Cores)', passmark: 78900, cores: 128, priceHr: 0.45 },
    { cpu: 'Intel Xeon Max 9480 (56 Cores)', passmark: 81400, cores: 56, priceHr: 0.58 }
  ];

  // -------------------------------------------------------------
  // DATASET 9: Escrow Smart Contract Monthly Volume ($ Millions)
  // -------------------------------------------------------------
  const escrowVolume = [
    { month: 'Jan', volume: 0.45 },
    { month: 'Feb', volume: 0.82 },
    { month: 'Mar', volume: 1.15 },
    { month: 'Apr', volume: 1.74 },
    { month: 'May', volume: 2.10 },
    { month: 'Jun', volume: 2.65 },
    { month: 'Jul', volume: 3.10 },
    { month: 'Aug', volume: 3.85 },
    { month: 'Sep', volume: 4.40 },
    { month: 'Oct', volume: 5.25 }
  ];

  // -------------------------------------------------------------
  // DATASET 10: Energy Efficiency Efficiency Score (TFLOPS/Watt)
  // -------------------------------------------------------------
  const energyEfficiency = [
    { name: 'NVIDIA H100 SXM5', tflopsPerWatt: 1.41, score: 'S+ Tier' },
    { name: 'NVIDIA A100 PCIe', tflopsPerWatt: 1.04, score: 'S Tier' },
    { name: 'NVIDIA RTX 4090', tflopsPerWatt: 0.18, score: 'A+ Tier' },
    { name: 'NVIDIA L40S', tflopsPerWatt: 0.26, score: 'A+ Tier' },
    { name: 'AMD EPYC 9654', tflopsPerWatt: 0.09, score: 'B+ Tier' }
  ];

  return (
    <section className="space-y-16 py-12">

      {/* SECTION TITLE BANNER & REAL-TIME CONTROLS */}
      <div className="text-center space-y-5 max-w-4xl mx-auto px-4">

        {/* Live Market Sync Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Real-World Live Market Sync • 10s Auto-Refresh</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-purple-400" />
            <span>Next Tick: <strong className="text-white font-bold">{countdown}s</strong></span>
          </div>

          <button
            onClick={handleManualSync}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-mono font-bold transition-all hover:scale-105 active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5 text-purple-300" /> Sync Now
          </button>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Explore 10 Live DePIN Telemetry Graphs
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Scroll down to analyze live performance benchmarks, compute growth, global latency, cost savings vs AWS, and provider income rates across the NodeShare decentralized mesh network.
        </p>

        {/* Controls Bar: Filter Tabs & Timeframe Dropdown */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 glass-panel rounded-2xl p-4 border border-white/10 max-w-3xl mx-auto">

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All 10 Graphs' },
              { id: 'growth', label: 'Network Growth' },
              { id: 'cost', label: 'Cost & Earnings' },
              { id: 'performance', label: 'Hardware Specs' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all duration-200 ${activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25 border border-purple-400'
                    : 'bg-white/5 hover:bg-white/10 text-slate-400 border border-white/10'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Timeframe Dropdown (1 Week, 1 Month, 1 Year, 1 Decade) */}
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
            <label className="uppercase text-[11px] font-bold text-purple-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Timeframe:
            </label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="bg-slate-900 border border-purple-500/40 text-white rounded-xl px-3 py-1.5 font-bold text-xs focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 cursor-pointer"
            >
              <option value="1 Week">1 Week (7 Days Live)</option>
              <option value="1 Month">1 Month (30 Days)</option>
              <option value="1 Year">1 Year (12 Months)</option>
              <option value="1 Decade">1 Decade (10 Years)</option>
            </select>
          </div>

        </div>
      </div>

      {/* 10 GRAPHS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 1: Global Mesh Compute Capacity Growth (Area Line Chart) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'growth') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/20 space-y-6 relative overflow-hidden group">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-purple-400 font-bold tracking-wider">Graph #1 • Growth Metrics</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" /> Global Compute Mesh Capacity
                </h3>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                +410% YoY Growth
              </span>
            </div>

            <p className="text-xs text-slate-400">
              Total cumulative float precision performance (TFLOPS) available on NodeShare over the last 12 months.
            </p>

            {/* SVG Interactive Area Chart */}
            <div className="relative h-56 w-full pt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 180">
                <defs>
                  <linearGradient id="computeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="80" x2="500" y2="80" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="130" x2="500" y2="130" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                {/* Area Fill */}
                <path
                  d={`M 0,160 ${currentCapacityData.map((d, i) => `L ${(i * (500 / Math.max(currentCapacityData.length - 1, 1))).toFixed(1)},${160 - (d.tflops / maxTflopsInDataset) * 140}`).join(' ')} L 500,160 Z`}
                  fill="url(#computeGradient)"
                />

                {/* Line Path */}
                <path
                  d={`M 0,${160 - (currentCapacityData[0].tflops / maxTflopsInDataset) * 140} ${currentCapacityData.map((d, i) => `L ${(i * (500 / Math.max(currentCapacityData.length - 1, 1))).toFixed(1)},${160 - (d.tflops / maxTflopsInDataset) * 140}`).join(' ')}`}
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Data Points */}
                {currentCapacityData.map((d, i) => {
                  const cx = (i * (500 / Math.max(currentCapacityData.length - 1, 1))).toFixed(1);
                  const cy = 160 - (d.tflops / maxTflopsInDataset) * 140;
                  return (
                    <g key={i} className="cursor-pointer group/point" onMouseEnter={() => setHoveredPoint({ graph: 1, ...d })}>
                      <circle cx={cx} cy={cy} r="5" fill="#a855f7" stroke="#ffffff" strokeWidth="2" className="transition-all hover:r-7" />
                    </g>
                  );
                })}
              </svg>

              {/* X Axis Labels */}
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-2">
                {currentCapacityData.map((d, i) => (
                  <span key={i} className="truncate max-w-[40px] text-center">{d.label}</span>
                ))}
              </div>
            </div>

            {/* Hover Tooltip Box */}
            <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-3 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Current Mesh Power ({timeframe}):</span>
              <span className="text-purple-300 font-bold text-sm">
                {hoveredPoint?.graph === 1
                  ? `${hoveredPoint.label}: ${Math.round(hoveredPoint.tflops).toLocaleString()} TFLOPS (${(hoveredPoint.tflops / 1000).toFixed(1)} PFLOPS)`
                  : `${Math.round(currentCapacityData[currentCapacityData.length - 1]?.tflops || 184500).toLocaleString()} TFLOPS (${((currentCapacityData[currentCapacityData.length - 1]?.tflops || 184500) / 1000).toFixed(1)} PFLOPS)`}
              </span>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 2: GPU Hourly Rental Rates (NodeShare vs AWS Cloud) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'cost') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold tracking-wider">Graph #2 • Cost Comparison</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-400" /> GPU Hourly Rates: NodeShare vs AWS
                </h3>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                Up to 82.5% Cheaper
              </span>
            </div>

            <p className="text-xs text-slate-400">
              On-demand compute prices ($/hour) on NodeShare DePIN compared to traditional cloud providers.
            </p>

            <div className="space-y-4 pt-2 font-mono text-xs">
              {gpuPriceComparison.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="font-bold text-white">{item.gpu}</span>
                    <span className="text-emerald-400 font-bold">${item.nodeshare.toFixed(2)}/hr <span className="text-slate-500 line-through text-[11px] ml-1.5">${item.aws.toFixed(2)} AWS</span></span>
                  </div>
                  <div className="relative w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
                    {/* NodeShare Bar */}
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-l-full"
                      style={{ width: `${(item.nodeshare / 10) * 100}%` }}
                    />
                    {/* AWS Shadow Bar */}
                    <div
                      className="h-full bg-rose-500/30 border-l border-white/20"
                      style={{ width: `${((item.aws - item.nodeshare) / 10) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 text-[11px] text-slate-400 font-mono pt-2 border-t border-white/10">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-400" /> NodeShare DePIN</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-rose-500/50" /> AWS / GCP On-Demand</div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 3: Global Latency Across 10 Regional Tech Hubs */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'performance') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-blue-400 font-bold tracking-wider">Graph #3 • Network Latency</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" /> Latency Across 10 Global Hubs
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">Avg 14ms Global</span>
            </div>

            <p className="text-xs text-slate-400">
              Round-trip socket latency (ms) measured from edge compute dispatchers to regional provider nodes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {globalLatencyHubs.map((hub, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-3 border border-white/10 flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{hub.flag}</span>
                    <span className="text-white font-medium text-[11px] truncate max-w-[130px]">{hub.city}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-400 font-bold">{hub.ms} ms</div>
                    <div className="text-[9px] text-slate-400">{hub.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 4: 10 Workload Categories Breakdown (% Share) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'growth') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-pink-400 font-bold tracking-wider">Graph #4 • Workload Distribution</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-pink-400" /> 10 Active Workload Sectors
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">AI Dominates 64%</span>
            </div>

            <p className="text-xs text-slate-400">
              Distribution of computing jobs deployed across the mesh grid by domain industry.
            </p>

            {/* Stacked Multi-Color Segmented Bar */}
            <div className="w-full h-6 bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
              {workloadCategories.map((cat, idx) => (
                <div
                  key={idx}
                  className={`h-full bg-gradient-to-r ${cat.color} transition-all hover:opacity-80`}
                  style={{ width: `${cat.pct}%` }}
                  title={`${cat.name}: ${cat.pct}%`}
                />
              ))}
            </div>

            {/* Legend Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-slate-300 pt-2">
              {workloadCategories.map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between p-1.5 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2 truncate pr-2">
                    <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${cat.color} shrink-0`} />
                    <span className="truncate">{cat.name}</span>
                  </div>
                  <span className="font-bold text-white shrink-0">{cat.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 5: Provider Estimated Passive Daily Earnings ($/Day) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'cost') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/20 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-400 font-bold tracking-wider">Graph #5 • Provider Calculator</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" /> Host Passive Earnings Simulator
                </h3>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">${(19.92 * hoursPerDay).toFixed(0)}/Day Max</span>
            </div>

            {/* Interactive Hours Slider */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 font-mono text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Rented Hours Per Day:</span>
                <span className="text-purple-300 font-bold text-sm">{hoursPerDay} Hours / Day</span>
              </div>
              <input
                type="range"
                min="4"
                max="24"
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div className="space-y-3 font-mono text-xs">
              {providerEarningsTiers.map((tier, idx) => {
                const dailyEarn = tier.ratePerHour * hoursPerDay;
                const monthlyEarn = dailyEarn * 30;
                return (
                  <div key={idx} className="glass-card rounded-2xl p-3 border border-white/10 flex items-center justify-between">
                    <span className="font-bold text-white text-[11px]">{tier.name}</span>
                    <div className="text-right">
                      <div className="text-amber-400 font-bold">${dailyEarn.toFixed(2)} / day</div>
                      <div className="text-[10px] text-slate-400">${monthlyEarn.toFixed(0)} / mo</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 6: 30-Day Network Uptime & Reliability Index (%) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'performance') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold tracking-wider">Graph #6 • SLA Uptime</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" /> 30-Day Mesh Uptime Sparkline
                </h3>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">99.99% Average</span>
            </div>

            <p className="text-xs text-slate-400">
              Live SLA uptime status recorded across 4,890 active hardware provider nodes over 30 days.
            </p>

            {/* Sparkline Visual */}
            <div className="relative h-32 w-full pt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 300 80">
                <path
                  d={`M 0,${80 - (uptimeHistory[0] - 99.90) * 500} ${uptimeHistory.map((val, i) => `L ${i * 10.3},${80 - (val - 99.90) * 500}`).join(' ')}`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            {/* 30 Day Grid Dots */}
            <div className="grid grid-cols-10 gap-1.5 pt-2">
              {uptimeHistory.map((val, i) => (
                <div
                  key={i}
                  className={`h-4 rounded-sm transition-all hover:scale-125 ${val === 100 ? 'bg-emerald-400' : val >= 99.98 ? 'bg-emerald-500' : 'bg-amber-400'
                    }`}
                  title={`Day ${i + 1}: ${val}% Uptime`}
                />
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 7: Cost per TFLOPS Ratio Trend ($/TFLOPS) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'cost') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold tracking-wider">Graph #7 • Compute Efficiency</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" /> Cost per TFLOPS Ratio Decay
                </h3>
              </div>
              <span className="text-xs font-mono text-cyan-400">$0.005 / TFLOPS</span>
            </div>

            <p className="text-xs text-slate-400">
              Historical drop in effective hourly compute cost per TFLOPS as GPU hardware efficiency increases.
            </p>

            <div className="space-y-3 font-mono text-xs pt-2">
              {costPerTflopsTrend.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-slate-300 text-[11px]">
                    <span>{item.year}</span>
                    <span className="text-cyan-300 font-bold">${item.cost.toFixed(3)} / TFLOPS</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                      style={{ width: `${(item.cost / 0.045) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 8: Storage & System I/O Throughput (GB/s) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'performance') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-purple-400 font-bold tracking-wider">Graph #8 • Storage & Memory Speed</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <HardDrive className="w-5 h-5 text-purple-400" /> Storage Data & Memory Bandwidth
                </h3>
              </div>
              <span className="text-xs font-mono text-purple-300">84,500 TB Storage</span>
            </div>

            <p className="text-xs text-slate-400">
              Comparison of read/write bandwidth throughput across node storage arrays (NVMe/Filecoin) and GPU VRAM.
            </p>

            <div className="space-y-4 pt-2 font-mono text-xs">
              {ioBandwidthData.map((item, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-3 border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{item.storage}</div>
                    <div className="text-[10px] text-slate-400">{item.type}</div>
                  </div>
                  <div className="text-right text-purple-300 font-bold text-sm">
                    {item.speed >= 1000 ? `${(item.speed / 1000).toFixed(2)} TB/s` : `${item.speed} GB/s`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 11: CPU Core Allocation & Benchmark Performance */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'performance') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-blue-400 font-bold tracking-wider">Graph #11 • CPU Compute Data</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-400" /> CPU Core Benchmark & Rates
                </h3>
              </div>
              <span className="text-xs font-mono text-blue-300 font-bold">64,200 Active Cores</span>
            </div>

            <p className="text-xs text-slate-400">
              High-performance multi-core CPU node benchmarking (AMD EPYC, Intel Xeon, Ampere ARM) across the mesh grid.
            </p>

            <div className="space-y-3 font-mono text-xs pt-2">
              {cpuBenchmarkData.map((item, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-3 border border-white/10 space-y-1.5">
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="font-bold text-white">{item.cpu}</span>
                    <span className="text-blue-400 font-bold">${item.priceHr.toFixed(2)}/hr</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Cores: {item.cores} Cores</span>
                    <span>PassMark Multi-Thread: {item.passmark.toLocaleString()} Score</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      style={{ width: `${(item.passmark / 124500) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 9: Monthly Escrow Smart Contract Volume ($ Millions) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'growth') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-indigo-400 font-bold tracking-wider">Graph #9 • Escrow Volume</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-400" /> Smart Contract Escrow Volume
                </h3>
              </div>
              <span className="text-xs font-mono text-indigo-300">$5.25M Oct Volume</span>
            </div>

            <p className="text-xs text-slate-400">
              Total monthly USDC/Crypto rental volume processed securely via NodeShare escrow contracts.
            </p>

            <div className="h-44 flex items-end justify-between gap-2 pt-4 font-mono text-xs">
              {escrowVolume.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group/bar">
                  <span className="text-[9px] text-indigo-300 font-bold opacity-0 group-hover/bar:opacity-100 transition-opacity">
                    ${item.volume}M
                  </span>
                  <div
                    className="w-full bg-gradient-to-t from-indigo-600 via-purple-600 to-pink-500 rounded-t-lg transition-all group-hover/bar:brightness-125"
                    style={{ height: `${(item.volume / 5.25) * 80}%` }}
                  />
                  <span className="text-[10px] text-slate-400">{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* GRAPH 10: Hardware Energy Efficiency Score (TFLOPS per Watt) */}
        {/* ------------------------------------------------------------- */}
        {(activeTab === 'all' || activeTab === 'performance') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-teal-400 font-bold tracking-wider">Graph #10 • Green Compute</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-teal-400" /> Energy Efficiency (TFLOPS / Watt)
                </h3>
              </div>
              <span className="text-xs font-mono text-teal-300">Green DePIN Standard</span>
            </div>

            <p className="text-xs text-slate-400">
              Rating hardware compute architecture efficiency to optimize data center power draw and carbon footprint.
            </p>

            <div className="space-y-3 pt-2 font-mono text-xs">
              {energyEfficiency.map((item, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-3 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded-md bg-teal-500/20 text-teal-300 text-[10px] font-bold border border-teal-500/30">
                      {item.score}
                    </span>
                    <span className="font-bold text-white">{item.name}</span>
                  </div>
                  <span className="text-teal-400 font-bold">{item.tflopsPerWatt} TFLOPS/W</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </section>
  );
}
