import React, { useState } from 'react'

function DynamicInput() {
    const[name,setName] = useState('Tamil')
  return (
    <div>
        <input type='text' id='txt' placeholder='Enter Name' value={name} onChange={(e)=>setName(e.target.value)}></input>
        <h3>Heloooo {name}!</h3>
    </div>
  )
}

export default DynamicInput