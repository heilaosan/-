import type { CanvasTransform } from '../hooks/useCanvasStore';

/**
 * 将屏幕坐标转换为画布坐标
 * 用于处理鼠标/触摸事件在缩放平移后的坐标映射
 * 
 * @param screenX - 屏幕X坐标
 * @param screenY - 屏幕Y坐标
 * @param transform - 当前画布变换状态
 * @returns 画布坐标 {x, y}
 */
export function screenToCanvas(
  screenX: number,
  screenY: number,
  transform: CanvasTransform
): { x: number; y: number } {
  return {
    x: (screenX - transform.x) / transform.scale,
    y: (screenY - transform.y) / transform.scale,
  };
}

/**
 * 将画布坐标转换为屏幕坐标
 * 
 * @param canvasX - 画布X坐标
 * @param canvasY - 画布Y坐标
 * @param transform - 当前画布变换状态
 * @returns 屏幕坐标 {x, y}
 */
export function canvasToScreen(
  canvasX: number,
  canvasY: number,
  transform: CanvasTransform
): { x: number; y: number } {
  return {
    x: canvasX * transform.scale + transform.x,
    y: canvasY * transform.scale + transform.y,
  };
}

/**
 * 限制缩放范围
 * 防止用户过度缩放导致体验问题
 * 
 * @param scale - 目标缩放值
 * @param min - 最小缩放值（默认0.1）
 * @param max - 最大缩放值（默认5）
 * @returns 限制后的缩放值
 */
export function clampScale(scale: number, min = 0.1, max = 5): number {
  return Math.min(Math.max(scale, min), max);
}

/**
 * 生成唯一ID
 * 使用时间戳和随机数组合确保唯一性
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 计算缩放后的鼠标位置偏移
 * 用于实现以鼠标为中心的缩放效果
 */
export function calculateZoomOffset(
  mouseX: number,
  mouseY: number,
  oldScale: number,
  newScale: number,
  currentTransform: CanvasTransform
): { x: number; y: number } {
  // 计算鼠标在画布上的位置
  const canvasX = (mouseX - currentTransform.x) / oldScale;
  const canvasY = (mouseY - currentTransform.y) / oldScale;
  
  // 计算新的变换位置，使鼠标指向的画布点保持不变
  return {
    x: mouseX - canvasX * newScale,
    y: mouseY - canvasY * newScale,
  };
}
