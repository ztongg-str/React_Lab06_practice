import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [lists, setLists] = useState(() => {
    try {
      const storeTasks = localStorage.getItem("my_list");
      return storeTasks ? JSON.parse(storeTasks) : [];
    } catch (error) {
      console.error("Error to parse data",error);
      return [];
    }
  });
  const [searchItem, setSearchItem] = useState("");
  const [input, setInput] = useState("");
  // Task: Create a filteredList variable using list.filter()
  // before mapping it to the UI.

  // Create
  const handleAdd = () => {
    if (!input.trim()) return;
    const addtask = [...lists, input];
    setLists(addtask);

    // store into localStorage
    localStorage.setItem("my_list", JSON.stringify(updateList));
    setInput("");
  };

  // Read: search/filter
  const filteredList = lists.filter((item) =>
    item.toLowerCase().includes(searchItem.toLowerCase()),
  );

  return (
    <div>
      <h2>Use to Input tasks</h2>
      <input
        type="text"
        placeholder="Enter your tasks"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        />
      <button onClick={handleAdd}>Add Task</button>

      <div>
        {lists.map((item, index) => (
          <div key={index}> {item}</div>
        ))}
      </div>

      <h2>Use to search tasks</h2>
      <input
        type="text"
        placeholder="Search for the tasks"
        value={searchItem}
        onChange={(e) => setSearchItem(e.target.value)}
      />

      {filteredList.length === 0 ? (
        <p>No task founded</p>
      ) : (
        filteredList.map((item, index) => <div key={index}>{item}</div>)
      )}
    </div>
  );
}

export default App;
