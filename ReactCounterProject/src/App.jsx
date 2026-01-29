import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 
  let [count,setCount]=useState(0);

  let addValue=()=>{
    setCount(count+1)
    console.log(setCount)
  }

  let deleteValue=()=>{
  if(count>0)
  {
    setCount(count-1)
    console.log(setCount)
  }
  }

  let resetValue=()=>{
  setCount(0)
    console.log(setCount)
  }

  return (
    <>
      <h1>REACT COUNTER {count} </h1>
      <br></br>
      <button onClick={addValue}>INCREASE COUNT</button>
      <br></br>
      <br></br>
      <button  onClick={deleteValue}>DECREASE COUNT</button>
      <br></br>
      <br></br>
      <button  onClick={resetValue}>RESET COUNT</button>

    </>
  )
}

export default App
