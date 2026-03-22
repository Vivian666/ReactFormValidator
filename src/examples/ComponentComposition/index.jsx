import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * Header 组件
 * @param {object} props
 * @param {string} props.title - 标题文本
 */
const Header = ({ title }) => (
  <header className="cc-header">
    <h1>{title}</h1>
  </header>
);

/**
 * Footer 组件
 * @param {object} props
 * @param {string} props.tagline - 标语
 * @param {string} props.copyright - 版权信息
 */
const Footer = ({ tagline, copyright }) => (
  <footer className="cc-footer">
    <p>{tagline}</p>
    <p>{copyright}</p>
  </footer>
);

/**
 * 示例2: 组件组合与 Props
 * 演示组件拆分和 Props 传递
 */
const ComponentComposition = () => {
  const title = 'Welcome to My React App';
  const tagline = 'Building great apps with React';
  const copyright = '© 2025 MyApp, All Rights Reserved';

  return (
    <ExampleContainer title="Component Composition & Props">
      <div className="cc-container">
        <Header title={title} />
        <div className="cc-content">
          <p>Main content goes here</p>
        </div>
        <Footer tagline={tagline} copyright={copyright} />
      </div>
    </ExampleContainer>
  );
};

export default ComponentComposition;
