import { useState } from 'react';
import { formatDate, getTodayDate } from '../../shared/utils';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * 任务表单组件
 * @param {object} props
 * @param {function} props.onAddTask - 添加任务回调
 */
const TaskForm = ({ onAddTask }) => {
  const [taskName, setTaskName] = useState('');
  const [dueDate, setDueDate] = useState(getTodayDate());
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskName && dueDate) {
      onAddTask({
        id: Date.now(),
        name: taskName,
        dueDate: dueDate,
        description,
        completed: false,
      });

      setTaskName('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="task-form-group">
        <input
          type="text"
          placeholder="Task Name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          required
        />
      </div>
      <div className="task-form-group">
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
      </div>
      <div className="task-form-group">
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
};

/**
 * 筛选按钮组件
 * @param {object} props
 * @param {function} props.onFilterChange - 筛选变更回调
 * @param {string} props.currentFilter - 当前筛选条件
 */
const FilterButtons = ({ onFilterChange, currentFilter }) => {
  const filters = [
    { key: 'all', label: 'All Tasks' },
    { key: 'completed', label: 'Completed Tasks' },
    { key: 'not-completed', label: 'Pending Tasks' },
  ];

  return (
    <div className="filter-buttons">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          className={`filter-btn ${currentFilter === key ? 'active' : ''}`}
          onClick={() => onFilterChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

/**
 * 任务列表组件
 * @param {object} props
 * @param {array} props.tasks - 任务列表
 * @param {function} props.onToggleTask - 切换任务状态回调
 * @param {function} props.onDeleteTask - 删除任务回调
 */
const TaskList = ({ tasks, onToggleTask, onDeleteTask }) => {
  if (tasks.length === 0) {
    return <p className="no-tasks">No tasks available!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={task.completed ? 'completed' : ''}>
          <h3>{task.name}</h3>
          <p>Due Date: {formatDate(task.dueDate)}</p>
          {task.description && <p>Description: {task.description}</p>}
          <p>Status: {task.completed ? 'Completed' : 'Not Completed'}</p>
          <div className="task-actions">
            <button
              className="task-action-btn complete"
              onClick={() => onToggleTask(task.id)}
            >
              {task.completed ? 'Mark as Not Completed' : 'Mark as Completed'}
            </button>
            <button
              className="task-action-btn delete"
              onClick={() => onDeleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

/**
 * 示例8: 任务提醒应用
 * 演示复杂状态管理和组件组合
 */
const TaskReminder = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'not-completed') return !task.completed;
    return true;
  });

  return (
    <ExampleContainer title="Task Reminder">
      <div className="task-reminder-wrapper">
        <TaskForm onAddTask={addTask} />
        <FilterButtons onFilterChange={setFilter} currentFilter={filter} />
        <TaskList
          tasks={filteredTasks}
          onToggleTask={toggleTaskCompletion}
          onDeleteTask={deleteTask}
        />
      </div>
    </ExampleContainer>
  );
};

export default TaskReminder;
