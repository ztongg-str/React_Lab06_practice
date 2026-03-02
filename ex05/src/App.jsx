import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
  localStorage.setItem(
    "todo_data",
    JSON.stringify([
      { id: 1, task: "task 1", done: false },
      { id: 2, task: "task 2", done: true },
    ])
  );
    // Task: Check localStorage for 'todo_data'.
    // Remember to use JSON.parse() safely!
  try {
    //get data from localStorage
    const storeTasks = localStorage.getItem("todo_data");
    if (storeTasks) {
      return JSON.parse(storeTasks);
    }
    return [];
  } catch (error) {
    console.error("Error parsing localStorage data",error);
    return [];
  }

    
  });
}

export default App;
