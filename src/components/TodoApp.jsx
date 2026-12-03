// TodoApp.jsx: This is the Manager. It will hold the state.
import { useState } from 'react';
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoStats from "./TodoStats";

function TodoApp() {
    // State for the list of tasks (starts empty)
    const [todos, setTodos] = useState([]);

    // State for the input field (starts empty)
    const [inputValue, setInputValue] = useState("");

    // The function to add a task
    const addTask = (e) => {
        e.preventDefault(); // Stops the page from refreshing on form submit

        // Prevent adding empty tasks
        if (inputValue.trim() === "") return;

        // Create the new task object
        const newTask = {
            id: Date.now(), // Generates a unique ID based on the current timestamp
            text: inputValue, 
            completed: false
        };

        // Updates the state with a new array containing the old tasks + the new task
        setTodos([...todos, newTask]);

        // Clear the input field
        setInputValue("");
    }

    // Function to mark a task as complete/incomplete
    const toggleTask = (id) => {
        setTodos(
            todos.map((task) => {
                if (task.id === id) {
                    // Create a NEW object for this task with the flipped completed status
                    return { ...task, completed: !task.completed };
                }
                // Leave all other tasks exactly as they are
                return task;
            })
        );
    };

    // Function to delete a task
    const deleteTask = (id) => {
        // Keep all tasks where the task.id is NOT equal to the id we want to delete
        const remainingTasks = todos.filter((task) => task.id !== id);
        setTodos(remainingTasks);
    }

  return (
    <div className="todo-container">
      <h1 className="app-title">My Tasks</h1>

      {/* Render the form */}
      <TodoForm inputValue={inputValue} setInputValue={setInputValue} addTask={addTask} />

      <TodoList tasks={todos} toggleTask={toggleTask} deleteTask={deleteTask} />

      {/* Render the stats */}
      <TodoStats tasks={todos} />
    </div>
  );
}

export default TodoApp;