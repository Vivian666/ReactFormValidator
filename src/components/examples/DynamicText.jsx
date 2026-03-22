import React, { useState } from 'react';
import ExampleWrapper from '../shared/ExampleWrapper';

const DynamicText = () => {
  const [text, setText] = useState('');

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <ExampleWrapper title="Dynamic Text Display">
      <div className="dynamic-text-container">
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Type something..."
        />
        <div className="typed-wrapper">
          <p className="typed-label">You typed:</p>
          <p className="typed-content">{text}</p>
        </div>
      </div>
    </ExampleWrapper>
  );
};

export default DynamicText;
