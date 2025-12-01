import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [input, setInput] = useState("")
  const [chips, setChips] = useState([])

  useEffect(() => {
    try {
      const savedChips = localStorage.getItem("chips")

      if (savedChips) {
        const parsed = JSON.parse(savedChips)
        if (Array.isArray(parsed)) {
          setChips(parsed)
        } else {
          localStorage.removeItem("chips")
        }
      }

    } catch (error) {
      console.log("Error reading localStorage", error)
      localStorage.removeItem("chips")
    }


  }, [])

  useEffect(() => {
    localStorage.setItem("chips", JSON.stringify(chips))
  }, [chips])

  function handleKey(e) {
    if (e.key === "Enter") {
      const value = e.target.value.trim()
      if (!value) return;

      if (chips.includes(value)) {
        setInput("")
        return;;
      }
     

      setChips(prev => [...prev, value])
      setInput("")
    }

  }

  function handleDelete(itemToDelete) {
    setChips(prev => prev.filter(item => item !== itemToDelete))
  }

  return (
    <>
      <div>
        <h1>Chips Input</h1>
      </div>

      <div className='input-container'>
        <input type="text"
          placeholder='Enter Text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyUp={handleKey} />
      </div>

      <div className='chips'>
        {chips.map((item) => (
          <div key={item} className='text'>
            {item}
            <button onClick={() => handleDelete(item)}>
              ❌
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
