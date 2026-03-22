import { useState } from 'react';
import {
  DynamicTextDisplay,
  ComponentComposition,
  CounterApp,
  TodoList,
  ImageGallery,
  RegistrationForm,
  ProfileCard,
  TaskReminder,
  ReactRouter,
  DataFetcher,
} from './examples';
import './App.css';

/**
 * 学习示例配置
 * 每个示例包含唯一的 id、显示标签和对应的组件
 */
const EXAMPLES = [
  { id: '1', label: '1. 动态文本显示', component: DynamicTextDisplay },
  { id: '2', label: '2. 组件组合与 Props', component: ComponentComposition },
  { id: '3', label: '3. 计数器应用', component: CounterApp },
  { id: '4', label: '4. 待办事项列表', component: TodoList },
  { id: '5', label: '5. 动态图片库', component: ImageGallery },
  { id: '6', label: '6. 注册表单验证', component: RegistrationForm },
  { id: '7', label: '7. 个人资料卡片', component: ProfileCard },
  { id: '8', label: '8. 任务提醒应用', component: TaskReminder },
  { id: '9', label: '9. React Router 应用', component: ReactRouter },
  { id: '10', label: '10. API 数据获取', component: DataFetcher },
];

/**
 * 侧边栏菜单组件
 * @param {object} props
 * @param {array} props.examples - 示例列表
 * @param {string} props.activeTab - 当前激活的标签
 * @param {function} props.onTabChange - 标签切换回调
 */
const Sidebar = ({ examples, activeTab, onTabChange }) => (
  <nav className="sidebar">
    <h3>项目列表</h3>
    <ul className="menu-list">
      {examples.map((example) => (
        <li key={example.id}>
          <button
            className={`menu-btn ${activeTab === example.id ? 'active' : ''}`}
            onClick={() => onTabChange(example.id)}
          >
            {example.label}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);

/**
 * 欢迎页面组件
 */
const WelcomePage = () => (
  <div className="welcome">
    <h2>欢迎来到 ReactFormValidator</h2>
    <p>选择左侧项目开始学习 React！</p>
  </div>
);

/**
 * 主应用组件
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('menu');

  const ActiveComponent = EXAMPLES.find((e) => e.id === activeTab)?.component;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React 学习项目 - ReactFormValidator</h1>
        <p>包含 10 个 React 学习示例</p>
      </header>

      <div className="app-wrapper">
        <Sidebar
          examples={EXAMPLES}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <main className="content">
          {activeTab === 'menu' ? (
            <WelcomePage />
          ) : (
            <div className="component-wrapper">
              {ActiveComponent && <ActiveComponent />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
