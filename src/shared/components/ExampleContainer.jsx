import React from 'react';
import './ExampleContainer.css';

/**
 * 示例容器组件 - 为所有学习示例提供统一的布局
 * @param {object} props
 * @param {string} props.title - 示例标题
 * @param {string} props.description - 示例描述
 * @param {React.ReactNode} props.children - 示例内容
 */
export const ExampleContainer = ({ title, description, children }) => {
  return (
    <div className="example-container">
      <header className="example-header">
        <h1>{title}</h1>
        {description && <p className="example-description">{description}</p>}
      </header>
      <div className="example-content">
        {children}
      </div>
    </div>
  );
};

export default ExampleContainer;
