import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem("items");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [inputValue, setInputValue] = useState("");

  const deleteItem = (id) => {
    // Remove item with matching id
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem("items", JSON.stringify(updatedItems));
  };

  const addItem = () => {
    if (!inputValue.trim()) return;
    const updatedItems = [...items, { id: Date.now(), text: inputValue }];
    setItems(updatedItems);
    localStorage.setItem("items", JSON.stringify(updatedItems));
    setInputValue("");
  };

  return (
    <div className="p-5">
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add item..."
      />
      <button onClick={addItem}>Add</button>

      <div>
        {items.length === 0 ? (
          <p>No items found.</p>
        ) : (
          items.map((item) => (
            <div key={item.id}>
              <span>{item.text}</span>
              <button onClick={() => deleteItem(item.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
