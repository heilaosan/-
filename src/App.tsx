import React, { useState, useCallback } from 'react';
import { InfiniteCanvas } from './components/Canvas/InfiniteCanvas';
import { LeftToolbar } from './components/Toolbar/LeftToolbar';
import { AIGeneratorInput } from './components/BottomInput/AIGeneratorInput';
import { getApiKey, saveApiKey } from './services/aiApi';
import './index.css';

function App() {
  const [activeTool, setActiveTool] = useState<'select' | 'hand'>('select');
  const [showSettings, setShowSettings] = useState(false);

  const handleToolChange = useCallback((tool: 'select' | 'hand') => {
    setActiveTool(tool);
  }, []);

  const handleUploadClick = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*,video/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log('上传文件:', file.name);
      }
    };
    input.click();
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0a0a]">
      <InfiniteCanvas />
      <LeftToolbar
        activeTool={activeTool}
        onToolChange={handleToolChange as (tool: 'select' | 'hand' | 'image' | 'video') => void}
        onUploadClick={handleUploadClick}
        onSettingsClick={() => setShowSettings(true)}
      />
      <AIGeneratorInput />
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
}

interface SettingsModalProps {
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const [apiKey, setApiKey] = React.useState(() => getApiKey() || '');

  const handleSave = () => {
    saveApiKey(apiKey);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100]">
      <div className="bg-[#1a1a1a] rounded-2xl p-6 w-full max-w-md shadow-2xl border border-white/10">
        <h2 className="text-xl font-semibold text-gray-200 mb-4">API 设置</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              ARK API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="请输入您的 ARK API Key"
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-200 placeholder-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <p className="mt-2 text-xs text-gray-500">
              API Key 仅存储在本地浏览器中
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-400 hover:bg-white/5 rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-white text-black hover:bg-gray-200 rounded-lg transition-colors font-medium"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
