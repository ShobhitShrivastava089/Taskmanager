import { useState, useEffect, useMemo } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';
import { getTasks, createTask, toggleTaskStatus, deleteTask } from './services/taskApi';
import './index.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All'); // 'All', 'Pending', 'Completed'

  // Fetch tasks on initial render
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getTasks();
      if (response.success) {
        setTasks(response.data);
      }
    } catch (err) {
      setError('Failed to fetch tasks. Ensure the backend server is running.');
      console.error('Fetch tasks error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTask = async (name) => {
    try {
      setIsAdding(true);
      const response = await createTask(name);
      if (response.success) {
        // Prepend the new task to the local state so we avoid a full network refetch
        setTasks((prevTasks) => [response.data, ...prevTasks]);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add task');
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggleStatus = async (id) => {
    // Optimistic UI update for a snappier user experience
    setTasks((prevTasks) => 
      prevTasks.map((task) => {
        if (task.id === id) {
          return { ...task, status: task.status === 'Pending' ? 'Completed' : 'Pending' };
        }
        return task;
      })
    );

    try {
      await toggleTaskStatus(id);
    } catch (err) {
      // Revert if API call fails
      fetchTasks();
      alert('Failed to update task status');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    // Optimistic UI update
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));

    try {
      await deleteTask(id);
    } catch (err) {
      // Revert if API call fails
      fetchTasks();
      alert('Failed to delete task');
    }
  };

  // Since the dataset is relatively small, filtering on the client is faster 
  // and avoids unnecessary API calls when switching tabs.
  const filteredTasks = useMemo(() => {
    if (filter === 'All') return tasks;
    return tasks.filter((task) => task.status === filter);
  }, [tasks, filter]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>

      <main className="app-main">
        <TaskForm onAddTask={handleAddTask} isAdding={isAdding} />
        
        <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

        {isLoading ? (
          <div className="loading">Loading tasks...</div>
        ) : error ? (
          <div className="error-message main-error">{error}</div>
        ) : (
          <TaskList 
            tasks={filteredTasks} 
            onToggleStatus={handleToggleStatus} 
            onDelete={handleDeleteTask} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
