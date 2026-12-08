import { useState } from 'react'
import BackgroundColor from './components/BackgroundColor';
import './App.css'
import TemperatureConverter from './components/TemperatureConverter';
import RegistrationForm from './components/RegistrationForm';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>Change Background color</h1>
     <BackgroundColor/>

     <TemperatureConverter/>

     <RegistrationForm/>
    </>
  )
}

export default App
