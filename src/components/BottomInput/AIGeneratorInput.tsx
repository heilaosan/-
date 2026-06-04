import React, { useState, useCallback, useRef } from 'react';
import { Send, Image as ImageIcon, Video, Loader2, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MediaType } from '../../hooks/useCanvasStore';
import { useCanvasStore } from '../../hooks/useCanvasStore';
import { generateMedia } from '../../services/aiApi';
import { screenToCanvas } from '../../utils/canvasMath';

/**
 * AI 生成器输入组件 - 高级暗黑风格
 */
export const AIGeneratorInput: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [genType, setGenType] = useState<MediaType>('image');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  
  const {
    transform,
    addMediaItem,
    generationStatus,
    setGenerationStatus,
    setGenerationError,
  } = useCanvasStore();

  /**
   * 快捷提示词
   */
  const suggestions = [
    '赛博朋克风格的城市夜景',
    '水墨山水画，云雾缭绕',
    '未来科技感机器人',
    '梦幻星空下的城堡',
    '樱花飘落的日本街道',
  ];

  /**
   * 处理生成请求
   */
  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || generationStatus === 'loading') return;

    setGenerationStatus('loading');
    setGenerationError(null);
    setShowSuggestions(false);

    try {
      const result = await generateMedia({
        prompt: prompt.trim(),
        type: genType,
      });

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const canvasPos = screenToCanvas(centerX, centerY, transform);

      addMediaItem({
        type: result.type,
        url: result.url,
        x: canvasPos.x - result.width / 2,
        y: canvasPos.y - result.height / 2,
        width: result.width,
        height: result.height,
      });

      setGenerationStatus('success');
      setPrompt('');
      
      setTimeout(() => setGenerationStatus('idle'), 2000);
    } catch (error) {
      setGenerationStatus('error');
      setGenerationError(error instanceof Error ? error.message : '生成失败');
    }
  }, [prompt, genType, transform, addMediaItem, setGenerationStatus, setGenerationError, generationStatus]);

  /**
   * 处理键盘事件
   */
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
    if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  }, [handleGenerate]);

  /**
   * 选择快捷提示词
   */
  const handleSuggestionClick = useCallback((text: string) => {
    setPrompt(text);
    setShowSuggestions(false);
    inputRef.current?.focus();
  }, []);

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4">
      {/* 快捷提示词弹窗 */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-full left-0 right-0 mb-3 p-3 rounded-2xl bg-[#1a1a1a]/95 backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            <div className="flex items-center gap-2 mb-2 px-1">
              <Wand2 className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-400">推荐描述</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((text, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleSuggestionClick(text)}
                  className="px-3 py-1.5 text-sm text-gray-300 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 hover:border-white/10 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {text}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 主输入面板 */}
      <motion.div 
        className={`relative flex items-end gap-3 p-3 rounded-3xl bg-[#1a1a1a]/90 backdrop-blur-xl border transition-all duration-300 ${
          isFocused 
            ? 'border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.5)]' 
            : 'border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
        }`}
        animate={{ scale: isFocused ? 1.01 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {/* 左侧功能按钮 */}
        <div className="flex items-center gap-1">
          <motion.button
            onClick={() => setGenType('image')}
            className={`p-2.5 rounded-2xl transition-all ${
              genType === 'image'
                ? 'bg-white/10 text-white'
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ImageIcon className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            onClick={() => setGenType('video')}
            className={`p-2.5 rounded-2xl transition-all ${
              genType === 'video'
                ? 'bg-white/10 text-white'
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Video className="w-5 h-5" />
          </motion.button>
        </div>

        {/* 输入区域 */}
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              setIsFocused(true);
              setShowSuggestions(true);
            }}
            onBlur={() => {
              setIsFocused(false);
              setTimeout(() => setShowSuggestions(false), 200);
            }}
            placeholder="描述你想要生成的场景..."
            className="w-full py-3 px-1 resize-none outline-none bg-transparent text-gray-200 placeholder-gray-600 text-[15px] leading-relaxed min-h-[48px] max-h-[120px]"
            rows={1}
            disabled={generationStatus === 'loading'}
          />
        </div>

        {/* 右侧操作区 */}
        <div className="flex items-center gap-1">
          <motion.button
            onClick={() => setShowSuggestions(!showSuggestions)}
            className={`p-2.5 rounded-2xl transition-all ${
              showSuggestions
                ? 'bg-white/10 text-white'
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Wand2 className="w-5 h-5" />
          </motion.button>

          <motion.button
            onClick={handleGenerate}
            disabled={!prompt.trim() || generationStatus === 'loading'}
            className={`flex items-center justify-center w-11 h-11 rounded-2xl transition-all ${
              generationStatus === 'loading'
                ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                : prompt.trim()
                ? 'bg-white text-black hover:bg-gray-200 shadow-lg'
                : 'bg-white/5 text-gray-600 cursor-not-allowed'
            }`}
            whileHover={prompt.trim() && generationStatus !== 'loading' ? { scale: 1.05 } : {}}
            whileTap={prompt.trim() && generationStatus !== 'loading' ? { scale: 0.95 } : {}}
          >
            {generationStatus === 'loading' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* 错误提示 */}
      <AnimatePresence>
        {generationStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-3 px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm text-center"
          >
            生成失败，请检查 API Key 设置
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
