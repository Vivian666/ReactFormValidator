import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * 数据获取的自定义 Hook
 * @param {string} url - API URL
 * @param {object} options - 请求选项
 * @returns {object} 数据、加载状态和错误信息
 */
export const useFetch = (url, options = {}) => {
  const { immediate = true, transform } = options;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // 使用 ref 来存储 transform 函数，避免它触发重新请求
  const transformRef = useRef(transform);
  transformRef.current = transform;

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.statusText}`);
      }
      const result = await response.json();
      setData(transformRef.current ? transformRef.current(result) : result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url]); // 只依赖 url

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [fetchData, immediate]);

  return { data, loading, error, refetch };
};
