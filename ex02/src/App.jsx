import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

const AlertBox = ({type, message}) => {
  // Task: Create avariable that switches Tailwind classes
  // If type is "error" (red), "Success"(green) or "warning"(yellow)

  return <div className={`p-4 rounded-lg ${type === "error"? "text-red-600": type === "warning"? "text-yellow-400": "text-green-600"}`}> {message}</div>
}

function App() {
  const [listOfMessage] = useState([
    { type: "error", message: "This message is error"},
    { type: "warning", message: "This message is warning"},
    { type: "success", message: "This message is success"}
  ])
  return (
    <div>
      {listOfMessage.map( (item, index) => (
        <AlertBox key={index} type={item.type} message={item.message}/>

      ))}
    </div>
  )
}

export default App
