import { useState } from 'react';

const TaskForm = ({ onAddTask, isAdding }) => {
  const [taskName, setTaskName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic client-side validation to prevent unnecessary API calls
    if (!taskName.trim()) {
      setError('Task name cannot be empty');
      return;
    }

    setError('');
    // Pass the task name to the parent component where the global state lives
    await onAddTask(taskName);
    
    // Clear the input after successful submission
    setTaskName('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={taskName}
          onChange={(e) => {
            setTaskName(e.target.value);
            if (error) setError(''); // Clear error context once user types again
          }}
          disabled={isAdding}
          className={error ? 'input-error' : ''}
        />
        <button type="submit" disabled={isAdding || !taskName.trim()}>
          {isAdding ? 'Adding...' : 'Add Task'}
        </button>
      </div>
      {error && <span className="error-message">{error}</span>}
    </form>
  );
};

export default TaskForm;
