import React, { useState } from 'react';
import { useCounter } from '../hooks';

function CounterApp() {
  const [step, setStep] = useState(1);
  const { counter, increment, decrement, reset } = useCounter(0, 0);

  const handleStepChange = (event) => {
    setStep(Number(event.target.value));
  };

  return (
    <div className="counter-container">
      <h1>Counter Application</h1>
      <div className="counter-display">
        <span>{counter}</span>
      </div>

      <div className="counter-buttons">
        <button className="counter-btn increment" onClick={() => increment(step)}>Increase by {step}</button>
        <button className="counter-btn decrement" onClick={() => decrement(step)}>Decrease by {step}</button>
        <button className="counter-btn reset" onClick={reset}>Reset</button>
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
  );
}

export default CounterApp;
