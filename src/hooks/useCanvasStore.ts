import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { generateId, clampScale, calculateZoomOffset } from '../utils/canvasMath';

// 本地类型定义
export type MediaType = 'image' | 'video';
export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error';

export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  scale?: number;
  createdAt: number;
}

export interface CanvasTransform {
  x: number;
  y: number;
  scale: number;
}

export interface AIGenerationParams {
  prompt: string;
  type: MediaType;
  width?: number;
  height?: number;
}

export interface AIGenerationResult {
  url: string;
  width: number;
  height: number;
  type: MediaType;
}

/**
 * 画布状态接口
 */
interface CanvasState {
  transform: CanvasTransform;
  mediaItems: MediaItem[];
  selectedId: string | null;
  generationStatus: GenerationStatus;
  generationError: string | null;
  
  setTransform: (transform: CanvasTransform) => void;
  pan: (dx: number, dy: number) => void;
  zoom: (delta: number, centerX: number, centerY: number) => void;
  resetView: () => void;
  
  addMediaItem: (item: Omit<MediaItem, 'id' | 'createdAt'>) => void;
  updateMediaItem: (id: string, updates: Partial<MediaItem>) => void;
  removeMediaItem: (id: string) => void;
  setSelectedId: (id: string | null) => void;
  
  setGenerationStatus: (status: GenerationStatus) => void;
  setGenerationError: (error: string | null) => void;
}

/**
 * 创建画布状态 Store
 */
export const useCanvasStore = create<CanvasState>()(
  immer((set) => ({
    transform: {
      x: 0,
      y: 0,
      scale: 1,
    },
    mediaItems: [],
    selectedId: null,
    generationStatus: 'idle',
    generationError: null,

    setTransform: (transform) =>
      set((state) => {
        state.transform = transform;
      }),

    pan: (dx, dy) =>
      set((state) => {
        state.transform.x += dx;
        state.transform.y += dy;
      }),

    zoom: (delta, centerX, centerY) =>
      set((state) => {
        const oldScale = state.transform.scale;
        const newScale = clampScale(oldScale * delta);
        
        const newOffset = calculateZoomOffset(
          centerX,
          centerY,
          oldScale,
          newScale,
          state.transform
        );
        
        state.transform.scale = newScale;
        state.transform.x = newOffset.x;
        state.transform.y = newOffset.y;
      }),

    resetView: () =>
      set((state) => {
        state.transform = { x: 0, y: 0, scale: 1 };
      }),

    addMediaItem: (item) =>
      set((state) => {
        const newItem: MediaItem = {
          ...item,
          id: generateId(),
          createdAt: Date.now(),
          rotation: item.rotation || 0,
          scale: item.scale || 1,
        };
        state.mediaItems.push(newItem);
      }),

    updateMediaItem: (id, updates) =>
      set((state) => {
        const item = state.mediaItems.find((i) => i.id === id);
        if (item) {
          Object.assign(item, updates);
        }
      }),

    removeMediaItem: (id) =>
      set((state) => {
        const index = state.mediaItems.findIndex((i) => i.id === id);
        if (index !== -1) {
          state.mediaItems.splice(index, 1);
        }
        if (state.selectedId === id) {
          state.selectedId = null;
        }
      }),

    setSelectedId: (id) =>
      set((state) => {
        state.selectedId = id;
      }),

    setGenerationStatus: (status) =>
      set((state) => {
        state.generationStatus = status;
      }),

    setGenerationError: (error) =>
      set((state) => {
        state.generationError = error;
      }),
  }))
);
