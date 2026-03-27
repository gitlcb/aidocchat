import React, { useState } from 'react';
import { Gavel, ThumbsUp, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  time: string;
  analysisResult?: {
    fileName: string;
    section: string;
    finding: string;
  };
}

export default function ChatMessage({ role, content, time, analysisResult }: ChatMessageProps) {
  const isUser = role === 'user';
  const [isLiked, setIsLiked] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = analysisResult 
      ? `分析结果：${analysisResult.fileName}\n${analysisResult.section}\n${analysisResult.finding}`
      : content;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      setIsCopied(true);
      toast.success('已复制到剪贴板');
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (!isLiked) {
      toast.success('感谢您的反馈！');
    }
  };

  return (
    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} group`}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`${
          isUser 
            ? 'bg-primary-container text-white rounded-tr-none' 
            : 'bg-surface-container-highest text-on-surface rounded-tl-none border-l-4 border-primary/20'
        } rounded-2xl px-6 py-4 max-w-[90%] shadow-sm leading-relaxed`}
      >
        {analysisResult ? (
          <>
            <p className="mb-4">
              我已完成对 <span className="font-bold text-primary underline underline-offset-4 cursor-pointer hover:text-primary-container transition-colors">{analysisResult.fileName}</span> 的分析。以下是关于 GDPR 和欧盟反垄断合规性的主要发现：
            </p>
            <div className="space-y-3 bg-white/50 p-4 rounded-xl">
              <div className="flex gap-3">
                <Gavel size={20} className="text-primary shrink-0" />
                <div>
                  <p className="font-bold text-sm">{analysisResult.section}</p>
                  <p className="text-sm text-on-surface-variant">{analysisResult.finding}</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          content
        )}
      </motion.div>
      
      <div className={`flex items-center gap-4 mt-2 px-1 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <span className="text-[10px] font-medium text-on-surface-variant uppercase tracking-widest">
          {isUser ? `已送达 • ${time}` : `智能助手 • ${time}`}
        </span>
        {!isUser && (
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={handleLike}
              className={`p-1 transition-colors ${isLiked ? 'text-primary' : 'hover:text-primary text-slate-400'}`}
            >
              <ThumbsUp size={12} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button 
              onClick={handleCopy}
              className={`p-1 transition-colors ${isCopied ? 'text-green-600' : 'hover:text-primary text-slate-400'}`}
            >
              {isCopied ? <Check size={12} /> : <Copy size={12} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
