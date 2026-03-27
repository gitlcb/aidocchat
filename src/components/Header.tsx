import React from 'react';
import { ChevronDown, Bot, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 z-50 glass-header shadow-[0_20px_50px_rgba(11,28,48,0.05)] flex justify-between items-center px-6 py-3">
      <div className="flex items-center gap-4">
        <div className="relative group cursor-pointer">
          <div className="flex items-center gap-3 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/15 hover:bg-surface-container transition-colors">
            <img 
              className="w-8 h-8 rounded-full object-cover" 
              src="https://picsum.photos/seed/avatar/100/100" 
              alt="AI Assistant"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-sm font-bold font-manrope text-blue-900 tracking-tight leading-none">Aidoc 智能助手</p>
              <p className="text-[10px] text-on-surface-variant font-medium">监管合规专家</p>
            </div>
            <ChevronDown size={16} className="text-blue-900" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full hover:bg-blue-100/50 transition-colors text-slate-500">
          <Bot size={20} />
        </button>
        <button className="p-2 rounded-full hover:bg-blue-100/50 transition-colors text-slate-500">
          <User size={20} />
        </button>
      </div>
    </header>
  );
}
