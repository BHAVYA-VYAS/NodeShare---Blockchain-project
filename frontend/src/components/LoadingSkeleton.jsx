import React from 'react';

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="glass-card rounded-3xl p-6 border border-white/10 space-y-4 animate-pulse"
        >
          <div className="flex justify-between items-center">
            <div className="w-24 h-5 bg-white/10 rounded-full" />
            <div className="w-16 h-4 bg-white/10 rounded-full" />
          </div>

          <div className="w-3/4 h-6 bg-white/10 rounded-lg" />

          <div className="flex items-center gap-3 pt-2">
            <div className="w-8 h-8 rounded-full bg-white/10" />
            <div className="w-28 h-4 bg-white/10 rounded-lg" />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="h-14 bg-white/5 rounded-xl" />
            <div className="h-14 bg-white/5 rounded-xl" />
            <div className="h-14 bg-white/5 rounded-xl" />
            <div className="h-14 bg-white/5 rounded-xl" />
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-white/10">
            <div className="w-20 h-6 bg-white/10 rounded-lg" />
            <div className="w-24 h-9 bg-purple-600/30 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
