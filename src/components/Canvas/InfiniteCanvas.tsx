import React, { useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCanvasStore } from '../../hooks/useCanvasStore';
import { GridBackground } from './GridBackground';
import { CanvasControls } from './CanvasControls';
import { MediaContainer } from '../MediaItem/MediaContainer';
import { EmptyState } from './EmptyState';

/**
 * 无限画布主组件
 */
export const InfiniteCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  
  const {
    transform,
    mediaItems,
    selectedId,
    pan,
    zoom,
    setSelectedId,
  } = useCanvasStore();

  const hasMediaItems = mediaItems.length > 0;

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && e.ctrlKey)) {
      isDraggingRef.current = true;
      lastMousePosRef.current = { x: e.clientX, y: e.clientY };
      e.preventDefault();
    }
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;
    
    pan(dx, dy);
    
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  }, [pan]);

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    
    if (e.ctrlKey || e.metaKey) {
      const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
      zoom(zoomFactor, e.clientX, e.clientY);
    } else {
      pan(-e.deltaX, -e.deltaY);
    }
  }, [pan, zoom]);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setSelectedId(null);
    }
  }, [setSelectedId]);

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      
      const dx = e.clientX - lastMousePosRef.current.x;
      const dy = e.clientY - lastMousePosRef.current.y;
      
      pan(dx, dy);
      
      lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('mousemove', handleGlobalMouseMove);

    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [pan]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden cursor-grab active:cursor-grabbing"
      onClick={handleCanvasClick}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <GridBackground />

      <motion.div
        className="absolute inset-0 origin-top-left"
        style={{
          x: transform.x,
          y: transform.y,
          scale: transform.scale,
        }}
        transition={{ type: 'tween', duration: 0 }}
      >
        <AnimatePresence>
          {mediaItems.map((item) => (
            <MediaContainer
              key={item.id}
              item={item}
              isSelected={item.id === selectedId}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {!hasMediaItems && <EmptyState />}
      </AnimatePresence>

      <CanvasControls />

      <AnimatePresence>
        {hasMediaItems && (
          <motion.div 
            className="absolute top-4 left-4 bg-white/70 backdrop-blur-xl rounded-xl px-4 py-2.5 text-sm text-gray-600 shadow-lg border border-white/50"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">滚轮</kbd>
                <span className="text-gray-400">平移</span>
              </span>
              <span className="w-px h-3 bg-gray-300" />
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">Ctrl</kbd>
                <span className="text-gray-400">+</span>
                <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">滚轮</kbd>
                <span className="text-gray-400">缩放</span>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
