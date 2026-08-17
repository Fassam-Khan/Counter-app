import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const addCount = ()=>{

    setCount(count+1)
  }

  const subCount = ()=>{
    setCount(count-1)
  }

  const resetFn = ()=>{
    setCount(0)

  }

  return (
   <>

   <div className='container'>
    <div>
      <h2>Counter App</h2>
    </div>
    <div className='count'>
      {count}
    </div>

    <div className='btn'>
      <button onClick={subCount} className='minus'>-</button>
      <button onClick={addCount} className='plus'>+</button>
    </div>

    <div>
      <button onClick={resetFn} className='reset'>Reset</button>
    </div>

   </div>
   </>

  )
}

export default App
