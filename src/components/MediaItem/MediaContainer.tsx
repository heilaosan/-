import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDrag } from '@use-gesture/react';
import { X, GripVertical } from 'lucide-react';
import type { MediaItem } from '../../hooks/useCanvasStore';
import { useCanvasStore } from '../../hooks/useCanvasStore';

interface MediaContainerProps {
  item: MediaItem;
  isSelected: boolean;
}

export const MediaContainer: React.FC<MediaContainerProps> = ({
  item,
  isSelected,
}) => {
  const { updateMediaItem, removeMediaItem, setSelectedId, transform } = useCanvasStore();

  const bindDrag = useDrag(
    ({ delta, first }) => {
      const canvasDeltaX = delta[0] / transform.scale;
      const canvasDeltaY = delta[1] / transform.scale;

      updateMediaItem(item.id, {
        x: item.x + canvasDeltaX,
        y: item.y + canvasDeltaY,
      });

      if (first) {
        setSelectedId(item.id);
      }
    },
    {
      pointer: { buttons: [1] },
    }
  );

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedId(item.id);
  }, [item.id, setSelectedId]);

  const handleDelete = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    removeMediaItem(item.id);
  }, [item.id, removeMediaItem]);

  return (
    <motion.div
      className={`absolute ${isSelected ? 'z-50' : 'z-10 hover:z-20'}`}
      style={{
        left: item.x,
        top: item.y,
        width: item.width,
        height: item.height,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      onClick={handleClick}
      {...(bindDrag() as any)}
    >
      {isSelected && (
        <>
          <div
            className="absolute -inset-2 rounded-2xl pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
              filter: 'blur(8px)',
            }}
          />
          
          <div className="absolute -inset-2 rounded-2xl border border-white/20 bg-white/5 pointer-events-none">
            <div className="absolute -top-9 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-1.5 bg-[#1a1a1a] rounded-lg border border-white/10 shadow-xl">
              <div className="flex items-center gap-1 px-2 text-gray-400 text-xs">
                <GripVertical className="w-3 h-3" />
                <span>移动</span>
              </div>
              
              <div className="w-px h-3 bg-white/10" />
              
              <button
                onClick={handleDelete}
                className="p-1.5 text-gray-400 hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ResizeHandle position="top-left" />
            <ResizeHandle position="top-right" />
            <ResizeHandle position="bottom-left" />
            <ResizeHandle position="bottom-right" />
          </div>
        </>
      )}

      <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#1a1a1a] border border-white/5">
        {item.type === 'image' ? (
          <img
            src={item.url}
            alt="AI生成图片"
            className="w-full h-full object-cover"
            draggable={false}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect width="100" height="100" fill="%231a1a1a"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23666" font-size="12"%3E加载失败%3C/text%3E%3C/svg%3E';
            }}
          />
        ) : (
          <video
            src={item.url}
            className="w-full h-full object-cover"
            controls={isSelected}
            draggable={false}
          />
        )}

        <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm text-white/80 text-[10px] font-medium rounded-md uppercase">
          {item.type}
        </div>
      </div>
    </motion.div>
  );
};

interface ResizeHandleProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const ResizeHandle: React.FC<ResizeHandleProps> = ({ position }) => {
  const getPositionClasses = () => {
    switch (position) {
      case 'top-left': return '-top-1 -left-1';
      case 'top-right': return '-top-1 -right-1';
      case 'bottom-left': return '-bottom-1 -left-1';
      case 'bottom-right': return '-bottom-1 -right-1';
    }
  };

  return (
    <div
      className={`absolute ${getPositionClasses()} w-2 h-2 bg-white rounded-full`}
    />
  );
};
