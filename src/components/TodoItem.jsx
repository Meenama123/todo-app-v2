// TodoItem: A single task
function TodoItem(props) {
    const { task, toggleTask, deleteTask } = props;

  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''}`} 
    onClick={() => toggleTask(task.id)}>
        <span className="task-text">
          {task.text}
        </span>
        {/* Add the onClick handler here */}
        <button className="delete-btn" onClick={(e) => {
          e.stopPropagation(); 
          deleteTask(task.id);
        }}>X</button>
    </div>
  );
}

export default TodoItem;