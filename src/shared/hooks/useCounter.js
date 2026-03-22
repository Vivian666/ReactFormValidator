import { useState, useCallback } from 'react';

/**
 * 计数器自定义 Hook
 * @param {number} initialValue - 初始值，默认为 0
 * @param {object} options - 配置选项
 * @returns {object} 计数器状态和操作方法
 */
export const useCounter = (initialValue = 0, options = {}) => {
  const { min = -Infinity, max = Infinity, step = 1 } = options;
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => {
    setCount((prev) => {
      const newValue = prev + step;
      return newValue <= max ? newValue : prev;
    });
  }, [step, max]);

  const decrement = useCallback(() => {
    setCount((prev) => {
      const newValue = prev - step;
      return newValue >= min ? newValue : prev;
    });
  }, [step, min]);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  const setCountValue = useCallback((value) => {
    setCount(Math.max(min, Math.min(max, value)));
  }, [min, max]);

  return {
    count,
    increment,
    decrement,
    reset,
    setCount: setCountValue,
  };
};
