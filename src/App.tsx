import React, { useState } from 'react';
import { ConfigPanel } from './components/ConfigPanel';
import { FileUploader } from './components/FileUploader';
import { DEFAULT_CONFIG, FormatterConfig } from './types';
import { formatWordDocument } from './lib/formatter';
import { saveAs } from 'file-saver';
import { Play, Download, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [config, setConfig] = useState<FormatterConfig>(DEFAULT_CONFIG);
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'processing' | 'completed' | 'error'>('idle');

  const handleProcess = async () => {
    if (files.length === 0) return;
    
    setIsProcessing(true);
    setStatus('processing');
    setProgress(0);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const blob = await formatWordDocument(file, config);
        saveAs(blob, `formatted_${file.name}`);
        setProgress(Math.round(((i + 1) / files.length) * 100));
      }
      setStatus('completed');
    } catch (error) {
      console.error('Processing error:', error);
      setStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-gray-100 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white shadow-lg shadow-gray-200">
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">WordAutoFormatter</h1>
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">智能文档自动排版工具</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <AnimatePresence mode="wait">
            {status === 'completed' && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-full text-sm font-medium"
              >
                <CheckCircle2 size={16} />
                处理完成！文件已自动下载
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={handleProcess}
            disabled={files.length === 0 || isProcessing}
            className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg shadow-gray-200"
          >
            {isProcessing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                正在处理 {progress}%
              </>
            ) : (
              <>
                <Play size={18} fill="currentColor" />
                开始自动排版
              </>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto p-8 grid grid-cols-12 gap-8 h-[calc(100vh-88px)]">
        {/* Left: Config Panel */}
        <div className="col-span-4 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">排版参数配置</h2>
            <button 
              onClick={() => setConfig(DEFAULT_CONFIG)}
              className="text-xs text-blue-500 hover:underline"
            >
              恢复默认
            </button>
          </div>
          <ConfigPanel config={config} onChange={setConfig} />
        </div>

        {/* Right: File Area */}
        <div className="col-span-8 flex flex-col h-full bg-white rounded-[32px] border border-gray-100 shadow-sm p-8">
          <FileUploader files={files} onFilesChange={setFiles} isProcessing={isProcessing} />
        </div>
      </main>

      {/* Progress Overlay for Mobile/Small Screens (Optional) */}
      {isProcessing && (
        <div className="fixed bottom-8 right-8 z-50">
          <div className="bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 flex items-center gap-4 min-w-[300px]">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="24" cy="24" r="20"
                  fill="none" stroke="#F3F4F6" strokeWidth="4"
                />
                <circle
                  cx="24" cy="24" r="20"
                  fill="none" stroke="#111827" strokeWidth="4"
                  strokeDasharray={125.6}
                  strokeDashoffset={125.6 * (1 - progress / 100)}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="absolute text-[10px] font-bold">{progress}%</span>
            </div>
            <div>
              <p className="text-sm font-bold">正在排版文档...</p>
              <p className="text-xs text-gray-400">请勿关闭页面</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
