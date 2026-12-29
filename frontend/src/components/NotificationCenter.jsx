import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, CheckCheck, Info, CheckCircle2, AlertTriangle, X } from 'lucide-react';

export default function NotificationCenter({ onClose }) {
  const { notifications, markAllRead } = useApp();

  return (
    <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl glass-panel shadow-2xl z-50 border border-white/15 overflow-hidden animate-in fade-in slide-in-from-top-2">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-purple-400" />
          <h3 className="text-sm font-bold text-white">Notifications</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={markAllRead}
            className="text-[11px] text-purple-400 hover:text-purple-300 flex items-center gap-1 font-medium"
          >
            <CheckCheck className="w-3.5 h-3.5" /> Mark all read
          </button>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto divide-y divide-white/5">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-slate-400 text-sm">No notifications</div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 transition-colors flex items-start gap-3 ${
                item.unread ? 'bg-purple-950/30' : 'hover:bg-white/5'
              }`}
            >
              <div className="mt-0.5">
                {item.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {item.type === 'info' && <Info className="w-4 h-4 text-blue-400" />}
                {item.type === 'system' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">{item.title}</h4>
                  <span className="text-[10px] text-slate-400">{item.time}</span>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
