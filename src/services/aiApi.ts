import axios from 'axios';
import type { AIGenerationParams, AIGenerationResult } from '../hooks/useCanvasStore';

/**
 * 豆包 Seedream-4.0 API 服务
 */

const isDev = import.meta.env.DEV;
const API_BASE_URL = isDev ? '/api/doubao' : 'https://ark.cn-beijing.volces.com/api/v3';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 300000,
});

apiClient.interceptors.request.use((config) => {
  const key = localStorage.getItem('ark_api_key') || '';
  if (key) {
    config.headers.Authorization = `Bearer ${key}`;
  }
  return config;
});

export async function generateImage(params: AIGenerationParams): Promise<AIGenerationResult> {
  const apiKey = localStorage.getItem('ark_api_key');
  
  if (!apiKey) {
    throw new Error('请先设置 API Key');
  }

  try {
    const response = await apiClient.post('/images/generations', {
      model: 'doubao-seedream-4-0-250828',
      prompt: params.prompt,
      size: '1024x1024',
      response_format: 'url',
      n: 1,
      // 去除水印参数
      watermark: false,
    });

    const result = response.data;
    
    if (result.data && Array.isArray(result.data) && result.data[0]?.url) {
      return {
        url: result.data[0].url,
        width: 1024,
        height: 1024,
        type: 'image',
      };
    }
    
    throw new Error('API 响应格式不正确');
  } catch (error: any) {
    console.error('生成图片失败:', error);
    
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      
      if (status === 401 || data?.error?.code === 'AuthenticationError') {
        throw new Error('API Key 无效或已过期');
      } else if (status === 403) {
        throw new Error('没有权限访问该模型');
      } else if (status === 429) {
        throw new Error('请求过于频繁');
      } else if (status === 400) {
        throw new Error('请求参数错误: ' + (data?.error?.message || '请检查提示词'));
      } else if (status === 404) {
        throw new Error('API 接口不存在');
      } else if (status >= 500) {
        throw new Error('服务器错误');
      } else {
        throw new Error(data?.error?.message || `请求失败 (${status})`);
      }
    } else if (error.request) {
      throw new Error('网络错误');
    } else {
      throw new Error(error.message || '生成失败');
    }
  }
}

export async function generateVideo(): Promise<AIGenerationResult> {
  throw new Error('视频生成功能暂未接入');
}

export async function generateMedia(params: AIGenerationParams): Promise<AIGenerationResult> {
  if (params.type === 'video') {
    return generateVideo();
  }
  return generateImage(params);
}

export async function validateApiKey(key: string): Promise<boolean> {
  if (!key || key.length < 10) {
    return false;
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/models`, {
      headers: {
        Authorization: `Bearer ${key}`,
      },
      timeout: 10000,
    });
    return response.status === 200;
  } catch (error: any) {
    console.error('验证 API Key 失败:', error.message);
    return false;
  }
}

export function saveApiKey(key: string): void {
  localStorage.setItem('ark_api_key', key);
}

export function getApiKey(): string | null {
  return localStorage.getItem('ark_api_key');
}

export function clearApiKey(): void {
  localStorage.removeItem('ark_api_key');
}
