// TodoForm.jsx: The Form for adding tasks
function TodoForm(props) {
    // Destructure the props passed from TodoApp
    const { inputValue, setInputValue, addTask } = props;

  return (
    // Attach addTask to the form's onSubmit event
    <form className="todo-form" onSubmit={addTask}>
        <input type="text" 
        placeholder="What needs to be done?" 
        className="todo-input" 
        // The Controlled Input setup 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)} />

        <button type="submit" className="add-btn">
            Add
        </button>
    </form>
  );
}

export default TodoForm;