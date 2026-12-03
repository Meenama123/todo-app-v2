# Interactive To-Do List App

A modern, responsive To-Do List application built with React and Vite. This project was designed to master controlled inputs, state immutability, and dynamic array manipulation (Add, Complete, Delete).

## 🚀 Live Demo
[View the live site here](PASTE_YOUR_VERCEL_LINK_HERE) 

## ✨ Features
- **Controlled Inputs:** A form that uses React state to track and capture user input.
- **Dynamic Lists:** Uses `.map()` to render tasks and `.filter()` to delete them without mutating the original state.
- **Task Completion:** Click any task to toggle its `completed` status, updating the CSS instantly.
- **Derived State:** The stats footer automatically calculates Total, Completed, and Remaining tasks based on the array length.
- **Empty State:** Displays a friendly message when there are no tasks.
- **Fully Responsive:** Adapts beautifully to mobile, tablet, and desktop screens.

## 🛠️ Technologies Used
- React (v18+)
- Vite
- CSS3 (Flexbox, CSS Variables, Conditional Classes)
- Git & GitHub
- Vercel (Deployment)

## 💻 How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/Meenama123/todo-app.git

2. Navigate into the project folder:
   ```bash
   cd todo-app-v2

3. Install dependencies:
    ```bash
    npm install

4. Start the development server
    ```bash
    npm run dev