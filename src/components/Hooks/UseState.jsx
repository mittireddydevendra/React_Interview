import { useState } from 'react'

/*
 UseState: to manage and update state in functional components.
*/

const UseState = () => {
  const [count, setCount] = useState(0)
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  const handleAdd = () => {
    setCount((prev) => prev + 1)
  }

  const handleSub = () => {
    setCount((prev) => prev - 1)
  }

  return (
    <div style={{
      background: darkMode ? "black" : "white",
      color: darkMode ? "white" : "black",
      padding: "100px"
    }}>
     {count >0 && <button onClick={handleSub}>-</button>} 
         {count}  
      {count < 10 && <button onClick={handleAdd}>+</button>}

    <input type= {showPassword ? "text" : "password"} placeholder='Enter Password'/>
    <button onClick={()=>setShowPassword(!showPassword)}>
      {showPassword ? "Hide" : "Show"}
    </button>
     <h2>{darkMode ? "Dark Mode" : "Light Mode"}</h2>

      <button onClick={() => setDarkMode(!darkMode)}>
        Change Theme
      </button>

    </div>
  )
}

export default UseState