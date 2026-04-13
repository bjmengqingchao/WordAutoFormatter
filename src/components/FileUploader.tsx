import React, { useCallback, useState } from 'react';
import { Upload, File, X, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface FileUploaderProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  isProcessing: boolean;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ files, onFilesChange, isProcessing }) => {
  const [isDragging, setIsDragging] = useState(false);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter(f => (f as File).name.endsWith('.docx'));
    onFilesChange([...files, ...droppedFiles]);
  }, [files, onFilesChange]);

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    onFilesChange(newFiles);
  };

  return (
    <div className="flex flex-col h-full">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={cn(
          "relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-3xl transition-all duration-300",
          isDragging ? "border-blue-500 bg-blue-50/50 scale-[0.99]" : "border-gray-200 bg-gray-50/50 hover:bg-gray-50",
          isProcessing && "opacity-50 pointer-events-none"
        )}
      >
        <div className="p-4 bg-white rounded-2xl shadow-sm mb-4">
          <Upload className={cn("transition-colors", isDragging ? "text-blue-500" : "text-gray-400")} size={32} />
        </div>
        <h4 className="text-lg font-semibold text-gray-800 mb-1">拖拽Word文件到这里</h4>
        <p className="text-sm text-gray-500 mb-6">支持批量处理多个 .docx 文档</p>
        
        <label className="px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium cursor-pointer hover:bg-gray-800 transition-colors">
          选择文件
          <input 
            type="file" 
            multiple 
            accept=".docx" 
            className="hidden" 
            onChange={(e) => {
              if (e.target.files) {
                const selectedFiles = Array.from(e.target.files);
                onFilesChange([...files, ...selectedFiles]);
              }
            }}
          />
        </label>
      </div>

      <div className="mt-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-sm font-bold text-gray-700">待处理列表 ({files.length})</h5>
          {files.length > 0 && !isProcessing && (
            <button 
              onClick={() => onFilesChange([])}
              className="text-xs text-red-500 hover:underline"
            >
              清空全部
            </button>
          )}
        </div>
        
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {files.map((file, idx) => (
              <motion.div
                key={`${file.name}-${idx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-2xl shadow-sm group"
              >
                <div className="p-2 bg-blue-50 text-blue-500 rounded-lg">
                  <File size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{file.name}</p>
                  <p className="text-[10px] text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
                {!isProcessing && (
                  <button 
                    onClick={() => removeFile(idx)}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
                {isProcessing && (
                  <Loader2 size={16} className="text-blue-500 animate-spin" />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {files.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-gray-300">
              <File size={48} strokeWidth={1} className="mb-2" />
              <p className="text-sm">暂无待处理文件</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
