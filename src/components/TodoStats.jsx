// TodoStats.jsx: The footer showing total/completed
function TodoStats(props) {
  const { tasks } = props;

  // Calculate the stats
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const remaining = total - completed;

  return (
    <div className="todo-stats">
      <span>{total} Total</span>
      <span>{completed} Completed</span>
      <span>{remaining} Remaining</span>
    </div>
  );
}

export default TodoStats;