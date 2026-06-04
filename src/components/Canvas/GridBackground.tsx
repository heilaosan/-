import React from 'react';
import { useCanvasStore } from '../../hooks/useCanvasStore';

/**
 * 网格背景组件 - 暗黑风格
 * 深黑背景 + 灰色网格线
 */
export const GridBackground: React.FC = () => {
  const { transform } = useCanvasStore();
  
  // 根据缩放级别计算网格大小
  const baseGridSize = 50;
  const gridSize = baseGridSize * transform.scale;
  
  // 计算网格偏移，使网格跟随画布平移
  const offsetX = transform.x % gridSize;
  const offsetY = transform.y % gridSize;
  
  // 暗黑风格：灰色网格线，低透明度
  const opacity = Math.min(0.15, 0.08 + transform.scale * 0.02);

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        // 深黑背景
        backgroundColor: '#0a0a0a',
        // 灰色网格线
        backgroundImage: `
          linear-gradient(to right, rgba(100, 100, 100, ${opacity}) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(100, 100, 100, ${opacity}) 1px, transparent 1px)
        `,
        backgroundSize: `${gridSize}px ${gridSize}px`,
        backgroundPosition: `${offsetX}px ${offsetY}px`,
      }}
    />
  );
};
