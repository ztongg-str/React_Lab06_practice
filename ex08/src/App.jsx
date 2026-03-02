import React, { useState } from 'react';

const TaskItem = ({ data, onToggle }) => {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={data.isCompleted}
        onChange={() => onToggle(data.id)}
      />
      <span className={data.isCompleted ? "line-through text-gray-400" : ""}>
        {data.text}
      </span>
    </div>
  );
};

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem("task08");
      return stored ? JSON.parse(stored) : [];
    } catch (error){
      console.error("erorr",error)
      return [];
    }
  });

  const [inputValue, setInputValue] = useState("");

  // Flip the isCompleted boolean for the matching task
  const handleToggle = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("task08", JSON.stringify(updatedTasks));
  };

  const handleAdd = () => {
    if (!inputValue.trim()) return;
    const updatedTasks = [
      ...tasks,
      { id: Date.now(), text: inputValue, isCompleted: false },
    ];
    setTasks(updatedTasks);
    localStorage.setItem("task08", JSON.stringify(updatedTasks));
    setInputValue("");
  };

  return (
    <div className="p-5">
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add a task..."
        
      />
      <button onClick={handleAdd}>
        Add
      </button>

      <div >
        {tasks.map((task) => (
          <TaskItem key={task.id} data={task} onToggle={handleToggle} />
        ))}
      </div>
    </div>
  );
}

export default App;