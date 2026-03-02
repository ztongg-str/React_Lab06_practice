import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

const TaskForm = ({onAdd}) => {
  const [inputValue, setInputValue] = useState("")

  const handleSubmit = () => {
    // Task: Call onAdd with an object { id: Date.now(), text: inputValue }
    // Task: Clear the input after adding 
    // Task: Save the list to the localstorage
    onAdd({ id: Date.now(), text: inputValue})
    setInputValue("")
    
  }
  return (
    <div>
      <input type="text"
              placeholder='Enter your text'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleSubmit}>Add</button>

    </div>
  )
}

function App() {
  const [tasks, setTasks] = useState( () =>{
    try {
      const storeTasks = localStorage.getItem("tasks")
      return storeTasks ? JSON.parse(storeTasks) : []

    } catch (error) {
      console.error ("Error parsing", error)
      return []
    }
  })

  const handleAdd = (newTask) => {
    const updateTask = [...tasks, newTask]
    setTasks(updateTask)

    // then save it to localstorage when the list have changed
    localStorage.setItem("tasks", JSON.stringify(updateTask))
  }


  return (
    <div>
      <h2>Task List</h2>
      <TaskForm onAdd={handleAdd}/>
      {tasks.length === 0 ? (
        <h3>There are no tasks yet</h3>
      ) : (
        tasks.map( (task) => (
        <div key={task.id} >{task.text}</div>
        ))
      )}
    </div>
  )
}

export default App
