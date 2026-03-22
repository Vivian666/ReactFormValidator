import { useState } from 'react';
import {
  DynamicTextDisplay,
  ComponentProps,
  CounterApp,
  TodoList,
  ImageGallery,
  RegistrationForm,
  ProfileCardApp,
  TaskReminder,
  ReactRouterApp,
  ApiDataFetcher,
  examplesConfig
} from './examples';
import ColorPalette from './components/App';
import './App.css';

const componentMap = {
  DynamicTextDisplay,
  ComponentProps,
  CounterApp,
  TodoList,
  ImageGallery,
  RegistrationForm,
  ProfileCardApp,
  TaskReminder,
  ReactRouterApp,
  ApiDataFetcher,
};

export default function App() {
  const [activeTab, setActiveTab] = useState('menu');

  const components = examplesConfig.map(config => ({
    ...config,
    component: componentMap[config.component]
  }));

  const ActiveComponent = components.find(c => c.id === activeTab)?.component;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React 学习项目 - ReactFormValidator</h1>
        <p>包含 10 个 React 学习示例</p>
      </header>

      <div className="app-wrapper">
        <nav className="sidebar">
          <h3>项目列表</h3>
          <ul className="menu-list">
            {components.map(comp => (
              <li key={comp.id}>
                <button
                  className={`menu-btn ${activeTab === comp.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(comp.id)}
                >
                  {comp.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="content">
          {activeTab === 'menu' ? (
            <div className="welcome">
              <h2>欢迎来到 ReactFormValidator</h2>
              <p>选择左侧项目开始学习 React！</p>
            </div>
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
