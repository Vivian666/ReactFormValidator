import { NavLink } from 'react-router-dom';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './styles.css';

/**
 * 首页组件
 */
const Home = () => (
  <div className="router-content">
    <h2>Home Page</h2>
    <p>Welcome to the Home Page!</p>
  </div>
);

/**
 * 关于页面组件
 */
const About = () => (
  <div className="router-content">
    <h2>About Page</h2>
    <p>Learn more about us on the About Page!</p>
  </div>
);

/**
 * 联系页面组件
 */
const Contact = () => (
  <div className="router-content">
    <h2>Contact Page</h2>
    <p>Get in touch with us through the Contact Page!</p>
  </div>
);

/**
 * 导航栏组件
 */
const Navbar = () => (
  <nav className="router-navbar">
    <ul>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'active' : '')}
          end
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Contact
        </NavLink>
      </li>
    </ul>
  </nav>
);

/**
 * 示例9: React Router 应用
 * 演示路由导航和页面切换
 */
const ReactRouterExample = () => {
  return (
    <Router>
      <div className="router-wrapper">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
};

export default ReactRouterExample;
