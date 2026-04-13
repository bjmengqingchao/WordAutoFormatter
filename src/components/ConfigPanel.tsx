import React from 'react';
import { FormatterConfig, HeadingStyle } from '../types';
import { Settings, Type, Layout, FileText, Hash } from 'lucide-react';

interface ConfigPanelProps {
  config: FormatterConfig;
  onChange: (config: FormatterConfig) => void;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, onChange }) => {
  const updateHeading = (level: 'h1' | 'h2' | 'h3' | 'h4' | 'h5', updates: Partial<HeadingStyle>) => {
    onChange({
      ...config,
      headings: {
        ...config.headings,
        [level]: { ...config.headings[level], ...updates },
      },
    });
  };

  const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 mb-4 text-gray-800 font-semibold">
        {icon}
        <h3>{title}</h3>
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );

  const InputGroup: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );

  return (
    <div className="h-full overflow-y-auto pr-4 custom-scrollbar">
      <Section title="基础设置" icon={<Settings size={18} />}>
        <div className="grid grid-cols-2 gap-4">
          <InputGroup label="默认字体">
            <select 
              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              value={config.baseFontFamily}
              onChange={(e) => onChange({ ...config, baseFontFamily: e.target.value })}
            >
              <option value="SimSun">宋体 (SimSun)</option>
              <option value="SimHei">黑体 (SimHei)</option>
              <option value="Microsoft YaHei">微软雅黑</option>
              <option value="KaiTi">楷体</option>
              <option value="Arial">Arial</option>
              <option value="Times New Roman">Times New Roman</option>
            </select>
          </InputGroup>
          <InputGroup label="字号 (pt)">
            <input 
              type="number" 
              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              value={config.baseFontSize}
              onChange={(e) => onChange({ ...config, baseFontSize: Number(e.target.value) })}
            />
          </InputGroup>
          <InputGroup label="行间距">
            <input 
              type="number" step="0.1"
              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              value={config.lineSpacing}
              onChange={(e) => onChange({ ...config, lineSpacing: Number(e.target.value) })}
            />
          </InputGroup>
          <InputGroup label="段后间距 (pt)">
            <input 
              type="number"
              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              value={config.paragraphSpacing}
              onChange={(e) => onChange({ ...config, paragraphSpacing: Number(e.target.value) })}
            />
          </InputGroup>
        </div>
      </Section>

      <Section title="标题样式" icon={<Type size={18} />}>
        {(['h1', 'h2', 'h3', 'h4', 'h5'] as const).map((level) => (
          <div key={level} className="p-4 bg-gray-50 rounded-xl border border-gray-100 mb-4 last:mb-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-gray-700">{level.toUpperCase()} 标题</span>
              <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={config.headings[level].numbering}
                  onChange={(e) => updateHeading(level, { numbering: e.target.checked })}
                />
                自动编号
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <InputGroup label="字体">
                <select 
                  className="p-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                  value={config.headings[level].fontFamily}
                  onChange={(e) => updateHeading(level, { fontFamily: e.target.value })}
                >
                  <option value="SimHei">黑体</option>
                  <option value="SimSun">宋体</option>
                  <option value="Microsoft YaHei">微软雅黑</option>
                </select>
              </InputGroup>
              <InputGroup label="字号">
                <input 
                  type="number"
                  className="p-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                  value={config.headings[level].fontSize}
                  onChange={(e) => updateHeading(level, { fontSize: Number(e.target.value) })}
                />
              </InputGroup>
              <InputGroup label="对齐方式">
                <select 
                  className="p-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                  value={config.headings[level].alignment}
                  onChange={(e) => updateHeading(level, { alignment: e.target.value as any })}
                >
                  <option value="left">左对齐</option>
                  <option value="center">居中</option>
                  <option value="right">右对齐</option>
                  <option value="both">两端对齐</option>
                </select>
              </InputGroup>
              <InputGroup label="加粗">
                <button 
                  className={cn(
                    "p-1.5 border rounded-lg text-xs transition-colors",
                    config.headings[level].bold ? "bg-blue-50 border-blue-200 text-blue-600" : "bg-white border-gray-200 text-gray-400"
                  )}
                  onClick={() => updateHeading(level, { bold: !config.headings[level].bold })}
                >
                  {config.headings[level].bold ? '已加粗' : '常规'}
                </button>
              </InputGroup>
            </div>
          </div>
        ))}
      </Section>

      <Section title="页面设置" icon={<Layout size={18} />}>
        <div className="grid grid-cols-2 gap-4">
          <InputGroup label="纸张大小">
            <select 
              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              value={config.pageSetup.pageSize}
              onChange={(e) => onChange({ ...config, pageSetup: { ...config.pageSetup, pageSize: e.target.value as any } })}
            >
              <option value="A4">A4</option>
              <option value="Letter">Letter</option>
            </select>
          </InputGroup>
          <div className="col-span-2 grid grid-cols-2 gap-4">
            <InputGroup label="上边距 (磅)">
              <input 
                type="number"
                className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={config.pageSetup.marginTop / 20}
                onChange={(e) => onChange({ ...config, pageSetup: { ...config.pageSetup, marginTop: Number(e.target.value) * 20 } })}
              />
            </InputGroup>
            <InputGroup label="下边距 (磅)">
              <input 
                type="number"
                className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={config.pageSetup.marginBottom / 20}
                onChange={(e) => onChange({ ...config, pageSetup: { ...config.pageSetup, marginBottom: Number(e.target.value) * 20 } })}
              />
            </InputGroup>
          </div>
        </div>
      </Section>

      <Section title="页眉页脚" icon={<FileText size={18} />}>
        <div className="space-y-4">
          <InputGroup label="页眉内容">
            <input 
              type="text"
              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              placeholder="输入页眉文字..."
              value={config.headerFooter.headerText}
              onChange={(e) => onChange({ ...config, headerFooter: { ...config.headerFooter, headerText: e.target.value } })}
            />
          </InputGroup>
          <InputGroup label="页脚内容">
            <input 
              type="text"
              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              placeholder="输入页脚文字..."
              value={config.headerFooter.footerText}
              onChange={(e) => onChange({ ...config, headerFooter: { ...config.headerFooter, footerText: e.target.value } })}
            />
          </InputGroup>
          <div className="flex items-center gap-4 pt-2">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input 
                type="checkbox"
                checked={config.headerFooter.showPageNumber}
                onChange={(e) => onChange({ ...config, headerFooter: { ...config.headerFooter, showPageNumber: e.target.checked } })}
              />
              显示页码
            </label>
            {config.headerFooter.showPageNumber && (
              <select 
                className="p-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                value={config.headerFooter.pageNumberPosition}
                onChange={(e) => onChange({ ...config, headerFooter: { ...config.headerFooter, pageNumberPosition: e.target.value as any } })}
              >
                <option value="header">页眉</option>
                <option value="footer">页脚</option>
              </select>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
};

import { cn } from '../lib/utils';
