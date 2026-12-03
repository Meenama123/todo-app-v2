// TodoList.jsx: The container for all tasks
import TodoItem from "./TodoItem";

function TodoList(props) {
    // Receive the tasks array from props
    const { tasks, toggleTask, deleteTask } = props; // Add toggleTask here

    // If there are no tasks, show the empty state
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <p>No tasks yet. Add your first task above!</p>
            </div>
        );
    }

    // If there are tasks, map through them
    return (
        <div className="todo-list">
            {/* Map through the tasks and render a TodoItem for each */}
            {tasks.map((task) => (
                <TodoItem key={task.id} task={task} toggleTask={toggleTask} deleteTask={deleteTask} />
            ))}
        </div>
    );
}

export default TodoList;