import { useState } from 'react';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * 示例1: 动态文本显示
 * 演示 useState 的基本用法
 */
const DynamicTextDisplay = () => {
  const [text, setText] = useState('');

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <ExampleContainer title="Dynamic Text Display">
      <div className="dynamic-text-wrapper">
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Type something..."
          className="dynamic-text-input"
        />
        <div className="typed-wrapper">
          <p className="typed-label">You typed:</p>
          <p className="typed-content">{text}</p>
        </div>
      </div>
    </ExampleContainer>
  );
};

export default DynamicTextDisplay;
