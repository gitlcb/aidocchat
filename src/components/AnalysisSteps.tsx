import React from 'react';
import { Check, Settings2, AlertCircle, Ban } from 'lucide-react';
import { motion } from 'motion/react';

export interface Step {
  label: string;
  description: string;
  status: 'completed' | 'failed' | 'pending' | 'skipped';
}

interface AnalysisStepsProps {
  steps: Step[];
  isFailed?: boolean;
}

export default function AnalysisSteps({ steps, isFailed }: AnalysisStepsProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[90%] md:max-w-[70%] ${isFailed ? 'bg-error-container/30 border-error/10' : 'bg-surface-container-low border-outline-variant/15'} rounded-2xl p-6 border space-y-4`}
    >
      <div className="flex items-center gap-2 mb-2">
        {isFailed ? (
          <AlertCircle size={16} className="text-error" />
        ) : (
          <Settings2 size={16} className="text-primary" />
        )}
        <h4 className={`text-xs font-bold uppercase tracking-widest ${isFailed ? 'text-error' : 'text-primary'}`}>
          {isFailed ? '流程中断' : '分析流程'}
        </h4>
      </div>

      <div className="space-y-6 relative">
        {steps.map((step, index) => (
          <div 
            key={index} 
            className={`flex gap-4 relative ${index === steps.length - 1 ? 'step-line-last' : 'step-line'}`}
          >
            <div className={`z-10 rounded-full w-6 h-6 flex items-center justify-center shrink-0 ${
              step.status === 'completed' ? 'bg-tertiary-fixed text-on-tertiary-fixed' :
              step.status === 'failed' ? 'bg-error text-white' :
              step.status === 'skipped' ? 'bg-surface-container-high text-on-surface-variant' :
              'bg-surface-container-high text-on-surface-variant'
            }`}>
              {step.status === 'completed' && <Check size={14} strokeWidth={3} />}
              {step.status === 'failed' && <AlertCircle size={14} strokeWidth={3} />}
              {step.status === 'skipped' && <Ban size={14} />}
              {step.status === 'pending' && <div className="w-2 h-2 rounded-full bg-current animate-pulse" />}
            </div>
            <div className={`flex-1 ${step.status === 'skipped' ? 'opacity-40' : ''}`}>
              <p className={`text-sm font-semibold ${step.status === 'failed' ? 'text-error' : 'text-on-surface'}`}>
                {step.label}
              </p>
              {step.status === 'failed' && (
                <p className="text-sm font-bold mt-1 text-on-error-container">检测到潜在法律风险。</p>
              )}
              <p className={`text-xs ${step.status === 'failed' ? 'text-error mt-1' : 'text-on-surface-variant'} ${step.status === 'skipped' ? 'italic' : ''}`}>
                {step.status === 'skipped' ? '未执行 - 分析已阻断' : step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
