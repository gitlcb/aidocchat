import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import AnalysisSteps, { Step } from './components/AnalysisSteps';
import ChatInput from './components/ChatInput';
import { FileText, Plus, UploadCloud, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  time: string;
  type?: 'text' | 'analysis-steps' | 'analysis-result';
  steps?: Step[];
  isFailed?: boolean;
  analysisResult?: {
    fileName: string;
    section: string;
    finding: string;
  };
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isEmpty, setIsEmpty] = useState(true);
  const [activeNavItem, setActiveNavItem] = useState('chat');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleNewAnalysis = () => {
    setMessages([]);
    setIsEmpty(true);
  };

  const simulateAnalysis = async (userMsg: string) => {
    setIsEmpty(false);
    setActiveNavItem('chat');
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMsg,
      time: timeStr,
      type: 'text'
    };
    setMessages(prev => [...prev, userMessage]);

    // Simulate analysis steps
    const stepsId = (Date.now() + 1).toString();
    const initialSteps: Step[] = [
      { label: '解析文件', description: '正在提取条款...', status: 'pending' },
      { label: '合规性检查', description: '等待中', status: 'pending' },
      { label: '法律法规检查', description: '等待中', status: 'pending' },
      { label: '生成正式回复', description: '等待中', status: 'pending' },
    ];

    setMessages(prev => [...prev, {
      id: stepsId,
      role: 'assistant',
      content: '',
      time: timeStr,
      type: 'analysis-steps',
      steps: initialSteps
    }]);

    // Step 1: Parsing
    await new Promise(r => setTimeout(r, 1000));
    setMessages(prev => prev.map(m => m.id === stepsId ? {
      ...m,
      steps: m.steps?.map((s, i) => i === 0 ? { ...s, status: 'completed', description: '已从 PDF 中成功提取 142 条条款。' } : i === 1 ? { ...s, status: 'pending', description: '正在验证协议...' } : s)
    } : m));

    // Step 2: Compliance
    await new Promise(r => setTimeout(r, 1200));
    setMessages(prev => prev.map(m => m.id === stepsId ? {
      ...m,
      steps: m.steps?.map((s, i) => i === 1 ? { ...s, status: 'completed', description: '平台安全与数据隐私协议验证通过。' } : i === 2 ? { ...s, status: 'pending', description: '正在对齐 GDPR 框架...' } : s)
    } : m));

    // Step 3: Legal
    await new Promise(r => setTimeout(r, 1500));
    const isRisk = userMsg.includes('营销') || userMsg.includes('抓取');
    
    if (isRisk) {
      setMessages(prev => prev.map(m => m.id === stepsId ? {
        ...m,
        isFailed: true,
        steps: m.steps?.map((s, i) => 
          i === 2 ? { ...s, status: 'failed', description: '“积极的数据抓取”和“保证最低价”违反了欧盟《反不正当商业行为指令》(2005/29/EC)。' } : 
          i === 3 ? { ...s, status: 'skipped' } : s
        )
      } : m));
      return;
    }

    setMessages(prev => prev.map(m => m.id === stepsId ? {
      ...m,
      steps: m.steps?.map((s, i) => i === 2 ? { ...s, status: 'completed', description: '验证已通过欧盟 GDPR 框架对齐。' } : i === 3 ? { ...s, status: 'pending', description: '正在汇总报告...' } : s)
    } : m));

    // Step 4: Finalize
    await new Promise(r => setTimeout(r, 1000));
    setMessages(prev => prev.map(m => m.id === stepsId ? {
      ...m,
      steps: m.steps?.map((s, i) => i === 3 ? { ...s, status: 'completed', description: '报告已生成，可供审阅。' } : s)
    } : m));

    // Add Final Result
    const resultTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'assistant',
      content: '',
      time: resultTime,
      type: 'analysis-result',
      analysisResult: {
        fileName: '全球采购合同_v4.pdf',
        section: '第 4.2 节分析',
        finding: '数据本地化条款目前指向美国服务器。根据现行欧盟准则，这需要更新的 SCC（标准合同条款）框架。'
      }
    }]);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar 
        onNewAnalysis={handleNewAnalysis} 
        activeItem={activeNavItem}
        setActiveItem={setActiveNavItem}
      />
      
      <main className="flex-1 flex flex-col relative bg-white overflow-hidden">
        <Header />

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto pt-24 pb-32 px-4 md:px-12 lg:px-24 custom-scrollbar"
        >
          <AnimatePresence>
            {isEmpty ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="h-full flex items-center justify-center p-8 text-center"
              >
                <div className="max-w-md space-y-6">
                  <div className="w-24 h-24 bg-surface-container rounded-3xl mx-auto flex items-center justify-center mb-8 relative">
                    <FileText size={48} className="text-primary/40" />
                    <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-xl shadow-lg">
                      <Plus size={20} />
                    </div>
                  </div>
                  <h2 className="text-3xl font-manrope font-extrabold text-on-surface tracking-tight">准备好进行分析了吗？</h2>
                  <p className="text-on-surface-variant">上传法律文档、采购合同或监管文件，开始深度合规审计。</p>
                  
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <button 
                      onClick={() => simulateAnalysis("请审核附件中的 '全球采购合同_v4.pdf'，检查其是否符合 GDPR 和欧盟反垄断法规。请特别关注第 4.2 节。")}
                      className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10 text-left hover:bg-surface-container transition-colors group"
                    >
                      <UploadCloud size={24} className="text-primary mb-2 block" />
                      <span className="text-sm font-bold block">上传文档</span>
                      <span className="text-[10px] text-on-surface-variant">支持最高 50MB 的 PDF, DOCX</span>
                    </button>
                    <button 
                      onClick={() => simulateAnalysis("请分析这段营销文案草稿：“我们提供业内最低的价格，保证通过积极的数据抓取，比所有竞争对手的价格至少低 20%。”")}
                      className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10 text-left hover:bg-surface-container transition-colors"
                    >
                      <PenTool size={24} className="text-primary mb-2 block" />
                      <span className="text-sm font-bold block">输入文本</span>
                      <span className="text-[10px] text-on-surface-variant">分析条款草稿</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="max-w-4xl mx-auto space-y-10">
                {messages.map((msg) => (
                  <React.Fragment key={msg.id}>
                    {msg.type === 'text' && (
                      <ChatMessage 
                        role={msg.role} 
                        content={msg.content} 
                        time={msg.time} 
                      />
                    )}
                    {msg.type === 'analysis-steps' && msg.steps && (
                      <AnalysisSteps 
                        steps={msg.steps} 
                        isFailed={msg.isFailed} 
                      />
                    )}
                    {msg.type === 'analysis-result' && (
                      <ChatMessage 
                        role="assistant" 
                        content="" 
                        time={msg.time} 
                        analysisResult={msg.analysisResult}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        <ChatInput onSend={simulateAnalysis} />
      </main>
    </div>
  );
}
