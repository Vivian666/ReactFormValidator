import { useState } from 'react';

export const useCounter = (initialValue = 0, minValue = null, maxValue = null) => {
  const [counter, setCounter] = useState(initialValue);

  const increment = (step = 1) => {
    setCounter((prev) => {
      const newValue = prev + step;
      if (maxValue !== null && newValue > maxValue) return prev;
      return newValue;
    });
  };

  const decrement = (step = 1) => {
    setCounter((prev) => {
      const newValue = prev - step;
      if (minValue !== null && newValue < minValue) return prev;
      return newValue;
    });
  };

  const reset = () => {
    setCounter(initialValue);
  };

  const set = (value) => {
    setCounter(value);
  };

  return {
    counter,
    increment,
    decrement,
    reset,
    set,
  };
};
