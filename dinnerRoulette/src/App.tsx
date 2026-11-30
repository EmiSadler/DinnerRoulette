import { useState } from 'react'
import { RoulettePage } from './pages/RoulettePage'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <RoulettePage />
    </>
  )
}

export default App