import React, { useState } from 'react'
import Render from './Render'

const App = () => {
   const [name, setName] = useState("Tovino");
  return (
    <div>
      <h2>Hello from App.jsx</h2>
      <Render data={name}/>
      <button onClick={() => setName("Alex Pandian")}>Click Me</button>
    </div>
  )
}

export default App
