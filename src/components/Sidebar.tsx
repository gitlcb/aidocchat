import React from 'react';
import { 
  MessageSquare, 
  FileText, 
  Gavel, 
  Settings, 
  Plus, 
  HelpCircle, 
  Archive,
  LayoutDashboard
} from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface SidebarProps {
  onNewAnalysis: () => void;
  activeItem: string;
  setActiveItem: (item: string) => void;
}

export default function Sidebar({ onNewAnalysis, activeItem, setActiveItem }: SidebarProps) {
  const navItems = [
    { id: 'chat', icon: MessageSquare, label: '对话列表' },
    { id: 'docs', icon: FileText, label: '文档库' },
    { id: 'compliance', icon: Gavel, label: '合规检查' },
    { id: 'settings', icon: Settings, label: '设置' },
  ];

  const handleNavClick = (id: string, label: string) => {
    setActiveItem(id);
    if (id !== 'chat') {
      toast.info(`正在进入 ${label} 模块...`);
    }
  };

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 bg-blue-50/50 border-r border-blue-100/50 py-4 space-y-2">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <LayoutDashboard size={18} />
          </div>
          <span className="font-manrope font-extrabold text-blue-900 text-lg tracking-tighter">AidocChat</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id, item.label)}
            className={`w-full flex items-center px-4 py-3 gap-3 rounded-lg mx-2 transition-all duration-300 ease-in-out cursor-pointer ${
              activeItem === item.id 
                ? 'bg-white text-blue-700 shadow-sm' 
                : 'text-slate-600 hover:bg-blue-100/20'
            }`}
          >
            <item.icon size={18} />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="px-4 py-4 mt-auto border-t border-blue-100/50">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            onNewAnalysis();
            setActiveItem('chat');
            toast.success('已开启新分析会话');
          }}
          className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus size={18} />
          新建分析
        </motion.button>
        
        <div className="mt-4 space-y-1">
          <button 
            onClick={() => toast.info('帮助中心正在建设中')}
            className="w-full text-slate-500 hover:text-blue-600 px-4 py-2 flex items-center gap-3 text-xs transition-colors cursor-pointer"
          >
            <HelpCircle size={14} />
            <span>帮助</span>
          </button>
          <button 
            onClick={() => toast.info('归档功能即将上线')}
            className="w-full text-slate-500 hover:text-blue-600 px-4 py-2 flex items-center gap-3 text-xs transition-colors cursor-pointer"
          >
            <Archive size={14} />
            <span>归档</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
