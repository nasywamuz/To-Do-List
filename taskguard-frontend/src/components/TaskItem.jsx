function TaskItem({ task, onToggle, onDelete }) {
const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.isCompleted}
        onChange={() => onToggle(task.id, task.isCompleted)}
      />
      <div className="task-content">
        <span className={`task-text ${task.isCompleted ? "task-completed" : ""}`}>
          {task.title}
        </span>
        <span className="task-date">
          {formatDate(task.createdAt)}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="btn-remove"
      >
        Remove
      </button>
    </div>
  );
}

export default TaskItem;