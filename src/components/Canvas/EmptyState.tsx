import React from 'react';
import { motion } from 'framer-motion';

/**
 * 空状态引导组件
 */
export const EmptyState: React.FC = () => {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        {/* Logo 图片 */}
        <motion.div
          className="relative inline-block mb-8"
          animate={{ 
            y: [0, -8, 0],
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img 
            src="/wllogo.png" 
            alt="Logo"
            className="w-20 h-20 object-contain drop-shadow-2xl"
          />
          
          {/* 光晕效果 */}
          <div className="absolute inset-0 bg-white/10 blur-3xl -z-10 rounded-full" />
        </motion.div>

        {/* 标题 */}
        <motion.h1
          className="text-2xl font-semibold text-gray-200 mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          开始创作
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          className="text-gray-500 mb-8 text-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          在下方输入描述，让 AI 为你生成画面
        </motion.p>

        {/* 快捷键提示 */}
        <motion.div
          className="flex items-center justify-center gap-6 text-xs text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-white/5 rounded text-gray-400 border border-white/10">滚轮</kbd>
            <span>平移</span>
          </span>
          <span className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-white/5 rounded text-gray-400 border border-white/10">Ctrl</kbd>
            <span>+</span>
            <kbd className="px-2 py-1 bg-white/5 rounded text-gray-400 border border-white/10">滚轮</kbd>
            <span>缩放</span>
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};
