import React from 'react';
import { RotateCcw, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCanvasStore } from '../../hooks/useCanvasStore';

/**
 * 画布控制组件 - 高级暗黑风格
 */
export const CanvasControls: React.FC = () => {
  const { transform, zoom, resetView } = useCanvasStore();

  const handleZoomIn = () => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    zoom(1.25, centerX, centerY);
  };

  const handleZoomOut = () => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    zoom(0.8, centerX, centerY);
  };

  const zoomPercentage = Math.round(transform.scale * 100);

  return (
    <motion.div 
      className="absolute bottom-8 right-8 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="flex items-center gap-1 p-2 rounded-2xl bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <ControlButton
          onClick={handleZoomOut}
          icon={Minus}
          label="缩小"
          disabled={transform.scale <= 0.1}
        />

        <div className="px-3 py-2 min-w-[60px] text-center">
          <span className="text-sm font-medium text-gray-300">
            {zoomPercentage}%
          </span>
        </div>

        <ControlButton
          onClick={handleZoomIn}
          icon={Plus}
          label="放大"
          disabled={transform.scale >= 5}
        />

        <div className="w-px h-5 bg-white/10 mx-1" />

        <ControlButton
          onClick={resetView}
          icon={RotateCcw}
          label="重置"
        />
      </div>
    </motion.div>
  );
};

interface ControlButtonProps {
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  disabled?: boolean;
}

const ControlButton: React.FC<ControlButtonProps> = ({
  onClick,
  icon: Icon,
  label,
  disabled = false,
}) => (
  <motion.button
    onClick={onClick}
    disabled={disabled}
    className={`relative p-2 rounded-xl transition-all duration-200 group ${
      disabled
        ? 'text-gray-600 cursor-not-allowed'
        : 'text-gray-400 hover:text-white hover:bg-white/10'
    }`}
    whileHover={disabled ? {} : { scale: 1.1 }}
    whileTap={disabled ? {} : { scale: 0.9 }}
    title={label}
  >
    <Icon className="w-4 h-4" />
    
    {!disabled && (
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1a1a1a] text-gray-300 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
        {label}
      </span>
    )}
  </motion.button>
);
