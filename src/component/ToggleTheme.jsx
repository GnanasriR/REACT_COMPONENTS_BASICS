import React, { useState } from 'react'

function ToggleTheme() {
    const[mode,setMode] = useState(false)
  return (
    <div style={{backgroundColor:mode?'black':'white', color:mode?'white':'black',height:"100vh"}}>
        <button onClick={()=>setMode(!mode)}>Toggle Theme</button>
        <p>HELLO WORLD!</p>
        
    </div>
  )
}

export default ToggleTheme  