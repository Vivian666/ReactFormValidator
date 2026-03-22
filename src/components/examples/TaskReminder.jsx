import React, { useState } from 'react';
import ExampleWrapper from '../shared/ExampleWrapper';
import { formatDate, getTodayDate } from '../../utils/dateUtils';

const TaskForm = ({ addTask }) => {
  const [taskName, setTaskName] = useState('');
  const [dueDate, setDueDate] = useState(getTodayDate());
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskName && dueDate) {
      const newTask = {
        id: Date.now(),
        name: taskName,
        dueDate: dueDate,
        description,
        completed: false,
      };
      addTask(newTask);

      setTaskName('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div>
        <input
          type="text"
          placeholder="Task Name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
      </div>
      <div>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
      <div>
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

const Filter = ({ setFilter, currentFilter }) => {
  return (
    <div className="filter-buttons">
      <button 
        className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
        onClick={() => setFilter('all')}
      >All Tasks</button>
      <button 
        className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`}
        onClick={() => setFilter('completed')}
      >Completed Tasks</button>
      <button 
        className={`filter-btn ${currentFilter === 'not-completed' ? 'active' : ''}`}
        onClick={() => setFilter('not-completed')}
      >Pending Tasks</button>
    </div>
  );
};

const TaskList = ({ tasks, setTasks }) => {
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

  return (
    <div>
      {tasks.length > 0 ? (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <h3>{task.name}</h3>
              <p>Due Date: {formatDate(task.dueDate)}</p>
              {task.description && <p>Description: {task.description}</p>}
              <p>Status: {task.completed ? 'Completed' : 'Not Completed'}</p>
              <div className="task-actions">
                <button 
                  className="task-action-btn complete"
                  onClick={() => toggleTaskCompletion(task.id)}
                >
                  {task.completed ? 'Mark as Not Completed' : 'Mark as Completed'}
                </button>
                <button 
                  className="task-action-btn delete"
                  onClick={() => deleteTask(task.id)}
                >Delete</button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-tasks">No tasks available!</p>
      )}
    </div>
  );
};

const TaskReminder = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const handleFilterChange = (status) => {
    setFilter(status);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'not-completed') return !task.completed;
    return true;
  });

  return (
    <ExampleWrapper title="Task Reminder">
      <div className="task-reminder-container">
        <TaskForm addTask={addTask} />
        <Filter setFilter={handleFilterChange} currentFilter={filter} />
        <TaskList tasks={filteredTasks} setTasks={setTasks} />
      </div>
    </ExampleWrapper>
  );
};

export default TaskReminder;
