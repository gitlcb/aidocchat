import React, { useState, useRef, useEffect } from 'react';
import { Paperclip, Send, X } from 'lucide-react';
import { toast } from 'sonner';

interface ChatInputProps {
  onSend: (message: string) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (message.trim() || selectedFile) {
      const finalMsg = selectedFile 
        ? `[附件: ${selectedFile.name}] ${message}`
        : message;
      onSend(finalMsg);
      setMessage('');
      setSelectedFile(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        toast.error('文件大小不能超过 50MB');
        return;
      }
      setSelectedFile(file);
      toast.success(`已选择文件: ${file.name}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="absolute bottom-0 left-0 right-0 p-6 md:px-12 lg:px-24 glass-header">
      <div className="max-w-4xl mx-auto">
        {selectedFile && (
          <div className="mb-2 flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-lg border border-primary/20 w-fit animate-in fade-in slide-in-from-bottom-2">
            <Paperclip size={14} className="text-primary" />
            <span className="text-xs font-medium text-primary truncate max-w-[200px]">{selectedFile.name}</span>
            <button 
              onClick={() => setSelectedFile(null)}
              className="p-0.5 hover:bg-primary/10 rounded-full text-primary transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        )}
        <div className="relative flex items-end gap-3 bg-white p-2 rounded-2xl border border-outline-variant/20 shadow-xl focus-within:ring-2 focus-within:ring-primary/10 transition-all">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept=".pdf,.docx,.doc,.txt"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-xl transition-all cursor-pointer"
          >
            <Paperclip size={20} />
          </button>
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none focus:ring-0 py-3 px-1 text-sm resize-none custom-scrollbar max-h-48"
            placeholder="输入问题或上传文档..."
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!message.trim() && !selectedFile}
            className="bg-primary text-white p-3 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:scale-100 cursor-pointer"
          >
            <Send size={20} fill="currentColor" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between px-2">
          <div className="flex gap-2">
            <span className="bg-surface-container text-primary text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">GPT-4 Turbo</span>
            <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">企业模式</span>
          </div>
          <p className="text-[10px] text-on-surface-variant italic">由 Aidoc Intellect Engine v2.4 提供支持</p>
        </div>
      </div>
    </div>
  );
}
