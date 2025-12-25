import { useState } from 'react'
import './App.css'
import Info from './components/Info'
function App() {
  const [count, setCount] = useState(0)
  console.log(<h1>hellp</h1>)
  return (
    <>
      <Info />
     
    </>
  )
}

export default App
