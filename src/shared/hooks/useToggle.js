import { useState, useCallback } from 'react';

/**
 * 布尔值切换的自定义 Hook
 * @param {boolean} initialValue - 初始值，默认为 false
 * @returns {array} [value, toggle, setTrue, setFalse, setValue]
 */
export const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return [value, toggle, setTrue, setFalse, setValue];
};
