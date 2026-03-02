import { useState } from "react";

import "./App.css";

function App() {
  const [items, setItems] = useState([]); // Toggle between [] and ["Task"] to test
  const [input, setInput] = useState("")

  const addItem = () => {
    if(!input.trim()) return
    setItems([...items,input])
    setInput("")
  }

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">Inbox</h1>
      <input type="text"
              placeholder="Enter your messages"
              value={input}
              onChange={ (e) => setInput(e.target.value)}
      />

      <button onClick={addItem}>Add</button>
      {/* Task: If items.length is 0, show "No messages found". Else, map items. */}

      {
        items.length === 0 ? (
          <div>No messages were found</div>
        ) : (
          items.map( (item,index) => (
            <div key={index}> {item}</div>
          ))
        )
      }
    </div>
  );
}

export default App;
