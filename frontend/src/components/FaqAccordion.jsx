import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = items || [
    {
      q: "What is NodeShare DePIN Marketplace?",
      a: "NodeShare is a decentralized cloud marketplace that connects hardware owners (GPUs, CPUs, Storage) directly with AI developers, render artists, and researchers. By eliminating data center markups, users get up to 80% cheaper compute power."
    },
    {
      q: "How are rented compute resources isolated and secured?",
      a: "Every rental runs inside a zero-knowledge verified, encrypted KVM or Docker microVM container. Providers cannot access user data, disk memory, or SSH sessions."
    },
    {
      q: "How do compute providers get paid?",
      a: "Providers receive hourly earnings directly into their non-custodial crypto wallet (USDC/USDT or NS Tokens) as soon as compute hours complete."
    },
    {
      q: "What GPUs and CPUs are supported for hosting?",
      a: "We support NVIDIA RTX 3000/4000 series, A100, H100, AMD Threadripper, EPYC, and Apple Silicon nodes running Linux/Docker with decent Fiber upload bandwidth."
    },
    {
      q: "Can I pause or scale my compute rental anytime?",
      a: "Yes! Rentals are billed on a per-minute or per-hour basis with zero long-term commitment. You can stop or extend your instance from the Client Dashboard."
    }
  ];

  return (
    <div className="space-y-3">
      {faqData.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus:outline-none"
            >
              <span className="font-bold text-white text-sm sm:text-base flex items-center gap-2.5">
                <HelpCircle className="w-4 h-4 text-purple-400 shrink-0" />
                {item.q}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-purple-400 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-white/5 bg-white/5 animate-in fade-in duration-300">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
