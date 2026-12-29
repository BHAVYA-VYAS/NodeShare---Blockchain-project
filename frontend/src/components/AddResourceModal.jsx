import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Cpu, HardDrive, DollarSign, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AddResourceModal({ onClose }) {
  const { addNode } = useApp();
  const [formData, setFormData] = useState({
    title: 'NVIDIA RTX 4090 Workstation Node',
    type: 'GPU',
    gpu: 'NVIDIA GeForce RTX 4090 24GB',
    cpu: 'AMD Ryzen 9 7900X 12-Core',
    ram: '64 GB DDR5',
    storage: '1 TB NVMe SSD',
    pricePerHour: '0.42',
    region: 'North America',
    tflops: '82.6',
    category: 'AI Training & Rendering'
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const res = await addNode(formData);
    setLoading(false);

    if (res.success) {
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    } else {
      setErrorMsg(res.message || "Failed to publish node.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">Publish Compute Resource</h3>
                <p className="text-xs text-slate-400">List your GPU, CPU or Storage node on NodeShare P2P grid</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Listing Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  placeholder="e.g. Dual RTX 4090 AI Beast Rig"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Resource Category</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="GPU">GPU Compute Node</option>
                    <option value="CPU">High Core CPU Host</option>
                    <option value="RAM">RAM High Capacity</option>
                    <option value="Storage">Storage Vault</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target Region</label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="North America">North America (US-East/West)</option>
                    <option value="Europe">Europe (EU-Central)</option>
                    <option value="Asia Pacific">Asia Pacific (Tokyo/Singapore)</option>
                    <option value="Latin America">Latin America</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">GPU Specs</label>
                  <input
                    type="text"
                    required
                    value={formData.gpu}
                    onChange={(e) => setFormData({ ...formData, gpu: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">CPU Specs</label>
                  <input
                    type="text"
                    required
                    value={formData.cpu}
                    onChange={(e) => setFormData({ ...formData, cpu: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">RAM Capacity</label>
                  <input
                    type="text"
                    required
                    value={formData.ram}
                    onChange={(e) => setFormData({ ...formData, ram: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Storage SSD</label>
                  <input
                    type="text"
                    required
                    value={formData.storage}
                    onChange={(e) => setFormData({ ...formData, storage: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Est. TFLOPS</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.tflops}
                    onChange={(e) => setFormData({ ...formData, tflops: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Desired Price per Hour ($ USD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-2.5 text-slate-400 font-mono">$</span>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.pricePerHour}
                    onChange={(e) => setFormData({ ...formData, pricePerHour: e.target.value })}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-base focus:border-purple-500"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Recommended competitive rate for RTX 4090: $0.40 - $0.50 / hr</p>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/20 text-rose-300 text-xs">{errorMsg}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-glow-purple transition-all"
            >
              {loading ? 'Registering Node on Blockchain Mesh...' : 'Publish Node to Marketplace'}
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-white">Node Successfully Listed!</h3>
            <p className="text-xs text-slate-300">Your compute node is now active and discoverable on the marketplace.</p>
          </div>
        )}

      </div>
    </div>
  );
}
