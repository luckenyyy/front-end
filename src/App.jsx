import { useState } from 'react'
import './App.css'

function App() {

 const [count, setCount] = useState {0}

 const handleClick = () => {
  setCount(count + 1)
 }

  return (
    <>
      <div>

       <h1>Página desenvolvida pelo luckeny</h1>
       <button>Primeiro butão</button>
       <button onClick={handleClick}>Segundo botão: { count }</button>
       <footer>Firmigal 2026</footer>

        </div>
    </>
  )
}

export default App
