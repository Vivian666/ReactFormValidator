import { useState } from 'react';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * 单个待办事项组件
 * @param {object} props
 * @param {object} props.task - 任务对象
 * @param {function} props.onToggle - 切换完成状态回调
 * @param {function} props.onDelete - 删除任务回调
 */
const TodoItem = ({ task, onToggle, onDelete }) => (
  <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
    <span className="task-text" onClick={() => onToggle(task.id)}>
      {task.text}
    </span>
    <button className="delete-button" onClick={() => onDelete(task.id)}>
      X
    </button>
  </li>
);

/**
 * 示例4: 待办事项列表
 * 演示列表渲染和状态管理
 */
const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([
        ...tasks,
        { id: Date.now(), text: newTask, completed: false },
      ]);
      setNewTask('');
    }
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <ExampleContainer title="To-Do List">
      <div className="todo-wrapper">
        <div className="todo-input-wrapper">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className="todo-input"
          />
          <button className="add-task-button" onClick={addTask}>
            Add Task
          </button>
        </div>

        <ul className="todo-list">
          {tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={toggleTaskCompletion}
              onDelete={deleteTask}
            />
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="no-tasks">No tasks yet. Add one above!</p>
        )}
      </div>
    </ExampleContainer>
  );
};

export default TodoList;
