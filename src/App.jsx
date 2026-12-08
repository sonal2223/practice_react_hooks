import { useState } from 'react'
import BackgroundColor from './components/BackgroundColor';
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>Change Background color</h1>
     <BackgroundColor/>
    </>
  )
}

export default App
