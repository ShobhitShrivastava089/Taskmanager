const TaskItem = ({ task, onToggleStatus, onDelete }) => {
  const isCompleted = task.status === 'Completed';

  return (
    <li className={`task-item ${isCompleted ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggleStatus(task.id)}
          className="task-checkbox"
        />
        <span className="task-name">{task.name}</span>
      </div>
      
      <div className="task-actions">
        <span className={`status-badge ${task.status.toLowerCase()}`}>
          {task.status}
        </span>
        <button 
          className="delete-btn" 
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
