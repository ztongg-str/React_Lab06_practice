import { useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem("my_storage_key");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [inputValue, setInputValue] = useState("");

  // Automatically sync to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("my_storage_key", JSON.stringify(data));
  }, [data]);

  //add item using input
  const addItem = () => {
    if (!inputValue.trim()) return;
    setData([...data, { id: Date.now(), text: inputValue }]);
    setInputValue("");
  };

  //use it when we loop in map IN APP
  const deleteItem = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <div className="p-5">
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add item..."
        className="border p-1 mr-2"
      />
      <button onClick={addItem} className="bg-blue-500 text-white px-3 py-1 rounded">
        Add
      </button>

      <div className="mt-3">
        {data.length === 0 ? (
          <p>No items found.</p>
        ) : (
          data.map((item) => (
            <div key={item.id} className="flex items-center gap-2 mt-1">
              <span>{item.text}</span>
              <button
                onClick={() => deleteItem(item.id)}
                className="bg-red-500 text-white px-2 rounded"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App
