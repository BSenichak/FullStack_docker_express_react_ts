import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(()=>{
    fetch("http://localhost:3000").then(res => res.json()).then(data=> {
      console.log(data)
      setCount(data)
    })
  },[])

  return (
    <>
      <h1>my</h1>
      {JSON.stringify(count)}
    </>
  )
}

export default App
