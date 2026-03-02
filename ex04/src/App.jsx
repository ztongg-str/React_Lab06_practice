// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import shrimp from './assets/Prawns-vs-Shrimp.jpg'


const SmartImage = ({src}) => {
  // Task: If src is null/empty, show a gray placeholder div with "No Image".
  // If src exists, render the <img> with Tailwind 'object-cover'.
  return <div className='w-full h-full bg-gray-200 '>
    { src ? <img src={src} alt="" className='object-cover w-full h-full '/> : <div className=' bg-gray-500 h-52 w-52'> No Image</div> }
    {/* { src ? <div>No image</div>: <div>have image</div> } */}
  </div>

}

function App() {
  const src = shrimp 
  return (
    <div>
      <SmartImage src={src}/>
    </div>
    
  )
}

export default App
