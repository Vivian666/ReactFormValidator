import React from 'react';

const ExampleWrapper = ({ title, children, className = '' }) => {
  return (
    <div className={`example-wrapper ${className}`}>
      {title && <h1 className="example-title">{title}</h1>}
      <div className="example-content">
        {children}
      </div>
    </div>
  );
};

export default ExampleWrapper;
