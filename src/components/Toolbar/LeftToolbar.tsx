import React, { useState } from 'react';
import { 
  MousePointer2, 
  Hand, 
  Image as ImageIcon, 
  Video, 
  Settings,
  Upload,
  Type,
  Shapes
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type ToolType = 'select' | 'hand' | 'image' | 'video';

interface LeftToolbarProps {
  activeTool?: ToolType;
  onToolChange?: (tool: ToolType) => void;
  onUploadClick?: () => void;
  onSettingsClick?: () => void;
}

export const LeftToolbar: React.FC<LeftToolbarProps> = ({
  activeTool = 'select',
  onToolChange,
  onUploadClick,
  onSettingsClick,
}) => {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  const tools = [
    { id: 'select' as ToolType, icon: MousePointer2, label: '选择' },
    { id: 'hand' as ToolType, icon: Hand, label: '抓手' },
    { id: 'image' as ToolType, icon: ImageIcon, label: '图片' },
    { id: 'video' as ToolType, icon: Video, label: '视频' },
    { id: 'text' as ToolType, icon: Type, label: '文字' },
    { id: 'shape' as ToolType, icon: Shapes, label: '形状' },
  ];

  return (
    <motion.div 
      className="absolute left-4 top-1/2 -translate-y-1/2 z-50"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="flex flex-col gap-2 p-2 rounded-2xl bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <div className="flex flex-col gap-1">
          {tools.map((tool) => (
            <ToolbarButton
              key={tool.id}
              tool={tool}
              isActive={activeTool === tool.id}
              isHovered={hoveredTool === tool.id}
              onHover={() => setHoveredTool(tool.id)}
              onLeave={() => setHoveredTool(null)}
              onClick={() => onToolChange?.(tool.id)}
            />
          ))}
        </div>

        <div className="w-full h-px bg-white/10 my-1" />

        <div className="flex flex-col gap-1">
          <ToolbarButton
            tool={{ id: 'upload', icon: Upload, label: '上传' }}
            isActive={false}
            isHovered={hoveredTool === 'upload'}
            onHover={() => setHoveredTool('upload')}
            onLeave={() => setHoveredTool(null)}
            onClick={onUploadClick}
          />
          <ToolbarButton
            tool={{ id: 'settings', icon: Settings, label: '设置' }}
            isActive={false}
            isHovered={hoveredTool === 'settings'}
            onHover={() => setHoveredTool('settings')}
            onLeave={() => setHoveredTool(null)}
            onClick={onSettingsClick}
          />
        </div>
      </div>
    </motion.div>
  );
};

interface ToolbarButtonProps {
  tool: {
    id: string;
    icon: React.ElementType;
    label: string;
  };
  isActive: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick?: () => void;
}

const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  tool,
  isActive,
  isHovered,
  onHover,
  onLeave,
  onClick,
}) => {
  const Icon = tool.icon;

  return (
    <div className="relative">
      <motion.button
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onClick={onClick}
        className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
          isActive
            ? 'bg-white text-black'
            : 'text-gray-400 hover:text-white hover:bg-white/10'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon className="w-5 h-5" />
      </motion.button>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#1a1a1a] text-gray-300 text-xs rounded-lg whitespace-nowrap z-50 border border-white/10 shadow-xl"
          >
            {tool.label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
