import React, { useState } from 'react';
import ExampleWrapper from '../shared/ExampleWrapper';

const CounterApp = () => {
  const [counter, setCounter] = useState(0);
  const [step, setStep] = useState(1);
  const minValue = 0;

  const handleIncrement = () => {
    setCounter(prevCounter => prevCounter + step);
  };

  const handleDecrement = () => {
    if (counter - step >= minValue) {
      setCounter(prevCounter => prevCounter - step);
    }
  };

  const handleReset = () => {
    setCounter(0);
  };

  const handleStepChange = (event) => {
    setStep(Number(event.target.value));
  };

  return (
    <ExampleWrapper title="Counter Application">
      <div className="counter-container">
        <div className="counter-display">
          <span>{counter}</span>
        </div>

        <div className="counter-buttons">
          <button className="counter-btn increment" onClick={handleIncrement}>Increase by {step}</button>
          <button className="counter-btn decrement" onClick={handleDecrement}>Decrease by {step}</button>
          <button className="counter-btn reset" onClick={handleReset}>Reset</button>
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
    </ExampleWrapper>
  );
};

export default CounterApp;
