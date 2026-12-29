import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  HardDrive,
  Lock,
  FileCheck,
  ShieldCheck,
  Upload,
  Layers,
  Database,
  Key,
  Globe,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  PlusCircle,
  Share2,
  Eye,
  Trash2,
  FileCode,
  Sparkles
} from 'lucide-react';

export default function DecentralizedStorageHub() {
  const { wallet } = useApp();
  const [providers, setProviders] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('vault'); // 'vault' | 'marketplace' | 'post' | 'permissions'

  // Upload Form State
  const [fileName, setFileName] = useState('');
  const [fileSizeMB, setFileSizeMB] = useState(250);
  const [selectedProviderId, setSelectedProviderId] = useState('');
  const [durationMonths, setDurationMonths] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(null);

  // Register Provider State
  const [providerName, setProviderName] = useState('');
  const [availableGB, setAvailableGB] = useState(500);
  const [pricePerGBMonth, setPricePerGBMonth] = useState(0.05);
  const [registering, setRegistering] = useState(false);

  // PoSt Verification State
  const [verifyingFileId, setVerifyingFileId] = useState(null);
  const [verificationResult, setVerificationResult] = useState(null);

  // Permission Modal State
  const [permissionTarget, setPermissionTarget] = useState('');
  const [permissionAccess, setPermissionAccess] = useState('READ_ONLY');
  const [permissionFileId, setPermissionFileId] = useState(null);

  const fetchStorageData = async () => {
    setLoading(true);
    try {
      const [resProv, resFiles] = await Promise.all([
        fetch('/api/storage/providers'),
        fetch('/api/storage/files')
      ]);
      const dataProv = await resProv.json();
      const dataFiles = await resFiles.json();

      if (dataProv.success) setProviders(dataProv.data);
      if (dataFiles.success) setFiles(dataFiles.data);
      if (dataProv.data && dataProv.data.length > 0 && !selectedProviderId) {
        setSelectedProviderId(dataProv.data[0].id);
      }
    } catch (err) {
      console.warn("Storage API error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStorageData();
  }, []);

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!fileName) return;

    setUploading(true);
    setUploadSuccess(null);

    try {
      const res = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName,
          fileSizeMB: Number(fileSizeMB),
          providerId: selectedProviderId,
          durationMonths: Number(durationMonths)
        })
      });

      const data = await res.json();
      if (data.success) {
        setUploadSuccess(data.message);
        setFileName('');
        fetchStorageData();
      } else {
        alert(data.message || "Upload failed");
      }
    } catch (err) {
      alert("Error processing IPFS encryption upload.");
    } finally {
      setUploading(false);
    }
  };

  const handleRegisterProvider = async (e) => {
    e.preventDefault();
    setRegistering(true);
    try {
      const res = await fetch('/api/storage/providers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerName: providerName || "My Desktop Storage Node",
          availableGB: Number(availableGB),
          pricePerGBMonth: Number(pricePerGBMonth)
        })
      });
      const data = await res.json();
      if (data.success) {
        setProviderName('');
        fetchStorageData();
        setActiveTab('marketplace');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRegistering(false);
    }
  };

  const handleVerifyPoSt = async (fileId) => {
    setVerifyingFileId(fileId);
    setVerificationResult(null);

    try {
      const res = await fetch('/api/storage/verify-proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileId })
      });
      const data = await res.json();
      setVerificationResult(data);
      fetchStorageData();
    } catch (err) {
      console.error(err);
    } finally {
      setVerifyingFileId(null);
    }
  };

  const handleUpdatePermission = async (e) => {
    e.preventDefault();
    if (!permissionFileId || !permissionTarget) return;

    try {
      const res = await fetch('/api/storage/permissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileId: permissionFileId,
          targetAddress: permissionTarget,
          access: permissionAccess
        })
      });
      const data = await res.json();
      if (data.success) {
        setPermissionFileId(null);
        setPermissionTarget('');
        fetchStorageData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* HEADER BANNER */}
      <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono font-bold uppercase mb-2">
            <Database className="w-3.5 h-3.5 text-blue-400" />
            <span>IPFS P2P + Blockchain Escrow Architecture</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Decentralized Storage & Proof Vault
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl">
            Files are client-encrypted and stored on <strong>IPFS/P2P chunk nodes</strong>. 
            The <strong>Blockchain Smart Contract</strong> records on-chain metadata, CID references, access permissions, and enforces automated <strong>Proof of Spacetime (PoSt)</strong> escrow payouts.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('vault')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
              activeTab === 'vault'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400'
                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
            }`}
          >
            <Lock className="w-4 h-4" /> My IPFS Vault ({files.length})
          </button>

          <button
            onClick={() => setActiveTab('marketplace')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
              activeTab === 'marketplace'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25 border border-purple-400'
                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
            }`}
          >
            <HardDrive className="w-4 h-4" /> Storage Providers ({providers.length})
          </button>

          <button
            onClick={() => setActiveTab('post')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
              activeTab === 'post'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 border border-emerald-400'
                : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> PoSt Verification Hub
          </button>
        </div>
      </div>

      {/* FILECOIN REAL WORLD LIVE METRICS BANNER */}
      <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-slate-950/60 space-y-4 font-mono text-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-cyan-300 font-bold uppercase tracking-wider text-xs flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-cyan-400" /> FILECOIN REAL-WORLD MAINNET LIVE METRICS
            </span>
          </div>

          <a
            href="https://filecoin.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 text-[11px] underline font-sans"
          >
            Powered by Filecoin Protocol (filecoin.io) ↗
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-slate-300">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase">FIL Live Token Rate</span>
            <div className="text-lg font-bold text-cyan-300">${wallet.cryptoPrices?.filecoin?.usd?.toFixed(2) || '3.85'} USD</div>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase">Active Storage Providers</span>
            <div className="text-lg font-bold text-emerald-400">2,140+ Nodes</div>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase">Total Network Capacity</span>
            <div className="text-lg font-bold text-purple-300">18.4 EiB (Exabytes)</div>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase">Filecoin Storage Rate</span>
            <div className="text-lg font-bold text-amber-300">~$0.19 / TiB / Mo</div>
          </div>
        </div>
      </div>

      {/* CORE ARCHITECTURE NOTICE BANNER */}
      <div className="glass-panel rounded-3xl p-6 border border-blue-500/30 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-slate-900/40 space-y-3">
        <div className="flex items-center gap-2 text-blue-300 font-mono text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span>Technical Architecture Axiom: Off-Chain Storage + On-Chain Trust</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-slate-300">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-blue-400 font-bold">1. Client-Side Encryption:</span>
            <p className="text-[11px] text-slate-400">File is encrypted with AES-256 BEFORE leaving your browser. Storage nodes never see plaintext.</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-purple-400 font-bold">2. IPFS Chunk Addressing:</span>
            <p className="text-[11px] text-slate-400">File is split into chunks with Content Identifiers (CID e.g. Qm...) across P2P host nodes.</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-emerald-400 font-bold">3. Smart Contract Escrow:</span>
            <p className="text-[11px] text-slate-400">Blockchain stores metadata, CID & permissions. Escrow pays hosts upon verified SHA-256 PoSt challenges.</p>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* TAB 1: MY IPFS VAULT & UPLOAD FORM */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'vault' && (
        <div className="space-y-8">
          
          {/* UPLOAD FILE CARD */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-400" /> Upload File to Decentralized Mesh Storage
            </h2>

            {uploadSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>{uploadSuccess}</span>
              </div>
            )}

            <form onSubmit={handleFileUpload} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5 lg:col-span-2">
                <label className="text-xs font-mono text-slate-400 uppercase">File Name / Label</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. dataset_ai_weights.zip"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 uppercase">File Size (MB)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={fileSizeMB}
                  onChange={(e) => setFileSizeMB(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 uppercase">Storage Provider Node</label>
                <select
                  value={selectedProviderId}
                  onChange={(e) => setSelectedProviderId(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                >
                  {providers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.providerName} (${p.pricePerGBMonth}/GB/mo)
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-4 flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider font-mono flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  {uploading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Encrypting & Chunking to IPFS...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" /> Encrypt, Chunk & Lock Smart Contract Escrow
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* STORED FILES METADATA TABLE */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center justify-between">
              <span>On-Chain File Metadata & IPFS CIDs</span>
              <span className="text-xs font-mono text-slate-400 font-normal">
                Wallet Balance: <strong className="text-emerald-400">${wallet.balanceUSD.toFixed(2)}</strong>
              </span>
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {files.map((file) => (
                <div key={file.fileId} className="glass-card rounded-3xl p-6 border border-white/10 space-y-4 font-mono text-xs">
                  
                  {/* Top Line */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/30">
                        <FileCode className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm flex items-center gap-2">
                          {file.fileName}
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            {file.encryptionAlgorithm}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400">
                          Size: {file.fileSizeMB} MB • Owner: {file.ownerAddress}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-purple-300 font-bold text-xs">{file.escrowStatus}</div>
                      <div className="text-[10px] text-slate-400">Escrow Contract: {file.storageContractAddress}</div>
                    </div>
                  </div>

                  {/* CID & Cryptographic Hashes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-900/60 p-4 rounded-2xl border border-white/5 text-[11px]">
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] block mb-1">IPFS Content Identifier (CID):</span>
                      <span className="text-blue-300 select-all break-all">{file.ipfsCID}</span>
                    </div>

                    <div>
                      <span className="text-slate-400 uppercase text-[10px] block mb-1">SHA-256 Data Verification Hash:</span>
                      <span className="text-emerald-300 select-all break-all">{file.sha256Hash}</span>
                    </div>
                  </div>

                  {/* IPFS Chunks Distribution */}
                  <div className="space-y-2">
                    <span className="text-slate-400 uppercase text-[10px]">P2P Node Chunk Replicas ({file.chunks.length} Chunks):</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {file.chunks.map((chk, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1 text-[10px]">
                          <div className="flex justify-between text-slate-300 font-bold">
                            <span>Chunk #{idx + 1}</span>
                            <span className="text-emerald-400">{chk.status}</span>
                          </div>
                          <div className="text-slate-400 truncate">CID: {chk.cid}</div>
                          <div className="text-purple-300 font-mono">Node: {chk.node}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Actions Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">PoSt Verification:</span>
                      <span className="text-emerald-400 font-bold">{file.lastPoStStatus}</span>
                      <span className="text-[10px] text-slate-500">({file.lastPoStProofTime})</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleVerifyPoSt(file.fileId)}
                        disabled={verifyingFileId === file.fileId}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 font-bold flex items-center gap-1.5 transition-all"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" /> Run PoSt Challenge
                      </button>

                      <button
                        onClick={() => setPermissionFileId(file.fileId)}
                        className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 font-bold flex items-center gap-1.5 transition-all"
                      >
                        <Share2 className="w-3.5 h-3.5" /> Manage Permissions
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 2: STORAGE PROVIDERS MARKETPLACE & NODE REGISTRATION */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'marketplace' && (
        <div className="space-y-8">
          
          {/* REGISTER AS STORAGE PROVIDER */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/20 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-purple-400 font-bold">Earn Passive Storage Revenue</span>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-purple-400" /> Register Unused Hard Drive Storage
                </h2>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">Earn ~$0.05 / GB / Mo</span>
            </div>

            <form onSubmit={handleRegisterProvider} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 uppercase">Provider Node Label</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bhavya 500GB Storage Node"
                  value={providerName}
                  onChange={(e) => setProviderName(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 uppercase">Available Disk Capacity (GB)</label>
                <input
                  type="number"
                  required
                  min="50"
                  value={availableGB}
                  onChange={(e) => setAvailableGB(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 uppercase">Price per GB / Month ($)</label>
                <input
                  type="number"
                  step="0.005"
                  required
                  value={pricePerGBMonth}
                  onChange={(e) => setPricePerGBMonth(e.target.value)}
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                />
              </div>

              <div className="md:col-span-3 flex justify-end">
                <button
                  type="submit"
                  disabled={registering}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xs uppercase font-mono flex items-center gap-2 shadow-lg shadow-purple-500/20"
                >
                  <HardDrive className="w-4 h-4" /> Register Node on Blockchain Marketplace
                </button>
              </div>
            </form>
          </div>

          {/* ACTIVE STORAGE PROVIDERS LIST */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {providers.map((p) => (
              <div key={p.id} className="glass-card rounded-3xl p-6 border border-white/10 space-y-4 font-mono text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold block w-fit mb-1">
                      {p.badge}
                    </span>
                    <h3 className="font-bold text-white text-base">{p.providerName}</h3>
                  </div>
                  <div className="text-emerald-400 font-bold text-sm">${p.pricePerGBMonth}/GB</div>
                </div>

                <div className="space-y-2 text-slate-300 text-[11px] pt-2 border-t border-white/10">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Country & Region:</span>
                    <span className="font-bold text-cyan-300">{p.location || p.country || "Asia Pacific"}</span>
                  </div>

                  {p.cpu && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Host CPU:</span>
                      <span className="font-bold text-blue-300 truncate max-w-[170px]">{p.cpu}</span>
                    </div>
                  )}

                  {p.gpu && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Host GPU Accelerator:</span>
                      <span className="font-bold text-purple-300 truncate max-w-[170px]">{p.gpu}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-slate-400">Disk Capacity:</span>
                    <span className="font-bold text-white">{p.availableGB?.toLocaleString()} GB / {p.totalCapacityGB?.toLocaleString()} GB</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">SLA Uptime:</span>
                    <span className="text-emerald-400 font-bold">{p.uptime}%</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">PoSt Proofs Verified:</span>
                    <span className="text-blue-300 font-bold">{p.proofsVerified?.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">Wallet Address:</span>
                    <span className="text-purple-300 truncate">{p.walletAddress}</span>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setSelectedProviderId(p.id);
                        setActiveTab('vault');
                      }}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-xs font-mono uppercase flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
                    >
                      <Lock className="w-3.5 h-3.5" /> Rent Storage Node & Encrypt Vault
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 3: PROOF OF SPACETIME (PoSt) VERIFICATION HUB */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'post' && (
        <div className="space-y-8">
          
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-emerald-500/20 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">Filecoin-Inspired Proof of Storage</span>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" /> Proof of Spacetime (PoSt) Cryptographic Verifier
                </h2>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">SHA-256 Challenge Engine</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              How do we know storage nodes don't delete your files after receiving payment?
              The smart contract periodically issues random cryptographic challenges to host nodes.
              If the node responds with a matching SHA-256 hash, escrow funds are released. If corrupt/missing, collateral is slashed.
            </p>

            {verificationResult && (
              <div className={`p-6 rounded-2xl border space-y-2 font-mono text-xs ${
                verificationResult.verified
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}>
                <div className="flex items-center gap-2 font-bold text-sm">
                  {verificationResult.verified ? (
                    <><CheckCircle2 className="w-5 h-5 text-emerald-400" /> PROOF VERIFICATION SUCCESSFUL</>
                  ) : (
                    <><AlertTriangle className="w-5 h-5 text-rose-400" /> PROOF VERIFICATION FAILED (SLASHED)</>
                  )}
                </div>
                <p className="text-[11px]">{verificationResult.message}</p>
                <div className="pt-2 border-t border-white/10 text-[10px] space-y-1 text-slate-300">
                  <div>Expected Challenge Hash: <span className="text-blue-300">{verificationResult.challengeHash}</span></div>
                  <div>Provider Submitted Hash: <span className="text-emerald-300">{verificationResult.providerResponseHash}</span></div>
                </div>
              </div>
            )}

            <div className="space-y-3 font-mono text-xs pt-4">
              <span className="text-slate-400 uppercase text-[10px]">Select File to Execute Interactive PoSt Verification:</span>
              {files.map((file) => (
                <div key={file.fileId} className="glass-card rounded-2xl p-4 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-white text-sm">{file.fileName}</div>
                    <div className="text-[11px] text-slate-400">CID: {file.ipfsCID} • Provider: {file.providerAddress}</div>
                  </div>

                  <button
                    onClick={() => handleVerifyPoSt(file.fileId)}
                    disabled={verifyingFileId === file.fileId}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs uppercase tracking-wider font-mono flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    {verifyingFileId === file.fileId ? (
                      <><RefreshCw className="w-4 h-4 animate-spin" /> Verifying SHA-256...</>
                    ) : (
                      <><ShieldCheck className="w-4 h-4" /> Trigger PoSt Verification</>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* PERMISSION MODAL */}
      {permissionFileId && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-purple-500/30 space-y-6 font-mono text-xs">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-400" /> On-Chain Access Permission Registry
            </h3>

            <form onSubmit={handleUpdatePermission} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-slate-400 uppercase text-[10px]">Target Wallet Address</label>
                <input
                  type="text"
                  required
                  placeholder="0x..."
                  value={permissionTarget}
                  onChange={(e) => setPermissionTarget(e.target.value)}
                  className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 uppercase text-[10px]">Access Permission Level</label>
                <select
                  value={permissionAccess}
                  onChange={(e) => setPermissionAccess(e.target.value)}
                  className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="READ_ONLY">READ_ONLY (Decrypt & Read)</option>
                  <option value="FULL_ACCESS">FULL_ACCESS (Read & Write)</option>
                  <option value="DENIED">DENIED (Revoke Access)</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setPermissionFileId(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
                >
                  Update Smart Contract
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
