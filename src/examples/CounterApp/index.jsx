import { useState } from 'react';
import { useCounter } from '../../shared/hooks';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * 示例3: 计数器应用
 * 演示 useState 和自定义 Hook useCounter 的使用
 */
const CounterApp = () => {
  const [step, setStep] = useState(1);
  const { count, increment, decrement, reset } = useCounter(0, {
    min: 0,
    step: step,
  });

  const handleStepChange = (event) => {
    setStep(Number(event.target.value));
  };

  return (
    <ExampleContainer title="Counter Application">
      <div className="counter-wrapper">
        <div className="counter-display">
          <span>{count}</span>
        </div>

        <div className="counter-buttons">
          <button className="counter-btn increment" onClick={increment}>
            Increase by {step}
          </button>
          <button className="counter-btn decrement" onClick={decrement}>
            Decrease by {step}
          </button>
          <button className="counter-btn reset" onClick={reset}>
            Reset
          </button>
        </div>

        <div className="counter-step-control">
          <label>
            Set Increment/Decrement Step:
            <input
              type="number"
              value={step}
              onChange={handleStepChange}
              min="1"
            />
          </label>
        </div>
      </div>
    </ExampleContainer>
  );
};

export default CounterApp;
