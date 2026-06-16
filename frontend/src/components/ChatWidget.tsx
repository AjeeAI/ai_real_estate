'use client';
import { useState } from 'react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0px_12px_32px_rgba(0,0,0,0.15)] z-50 hover:scale-105 transition-transform"
      >
        <span className="material-symbols-outlined text-2xl animate-pulse-glow">smart_toy</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 w-[360px] bg-surface-bright rounded-2xl shadow-[0px_20px_40px_rgba(0,0,0,0.12)] border border-outline-variant/30 flex flex-col overflow-hidden font-inter">
      
      {/* Header */}
      <div className="px-5 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-lg">smart_toy</span>
          </div>
          <div>
            <h3 className="font-bold text-primary leading-none">AI Agent</h3>
            <span className="text-[10px] text-on-surface-variant font-medium">Elite Concierge</span>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-outline hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
      </div>

      {/* Chat Area */}
      <div className="p-5 bg-surface/50 h-[300px] overflow-y-auto flex flex-col gap-4">
        
        {/* Agent Message */}
        <div className="flex gap-3">
          <div className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 mt-1">
            <span className="material-symbols-outlined text-[12px]">auto_awesome</span>
          </div>
          <div className="bg-white border border-outline-variant/30 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-on-surface leading-relaxed">
            Hello! I'm your dedicated concierge for 1440 Skyline Dr. I noticed you're looking at the investment insights. Would you like me to pull the 5-year appreciation history for this specific street?
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-col gap-2 ml-9">
          <button className="self-start text-xs border border-outline-variant text-on-surface-variant px-3 py-1.5 rounded-full bg-white hover:bg-surface-variant transition-colors flex items-center gap-1 shadow-sm">
            <span className="material-symbols-outlined text-[14px]">show_chart</span> Show appreciation history
          </button>
          <button className="self-start text-xs border border-outline-variant text-on-surface-variant px-3 py-1.5 rounded-full bg-white hover:bg-surface-variant transition-colors flex items-center gap-1 shadow-sm">
            <span className="material-symbols-outlined text-[14px]">event_available</span> Book a private tour
          </button>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-outline-variant/30">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Ask me anything about this property..."
            className="w-full bg-surface-container rounded-full pl-4 pr-12 py-3 text-sm text-on-surface border-none focus:ring-1 focus:ring-primary outline-none"
          />
          <button className="absolute right-1.5 top-1.5 w-8 h-8 bg-primary rounded-full text-white flex items-center justify-center hover:bg-on-primary-fixed-variant transition-colors">
            <span className="material-symbols-outlined text-sm">arrow_upward</span>
          </button>
        </div>
      </div>

      {/* Bottom Tab Bar */}
      <div className="flex justify-between items-center px-2 py-2 bg-surface-container-lowest border-t border-outline-variant/30">
        {[
          { icon: 'chat', label: 'Chat', active: true },
          { icon: 'auto_awesome', label: 'Insights', active: false },
          { icon: 'real_estate_agent', label: 'Listings', active: false },
          { icon: 'settings', label: 'Settings', active: false },
        ].map(tab => (
          <button key={tab.label} className={`flex flex-col items-center justify-center w-16 py-1 rounded-lg transition-colors ${tab.active ? 'bg-primary text-white shadow-sm' : 'text-outline hover:text-on-surface hover:bg-surface-container'}`}>
            <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
            <span className="text-[9px] font-medium mt-0.5">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}