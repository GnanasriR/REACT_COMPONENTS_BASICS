import React, { useState } from 'react'

function Toggle() {
    const[show , setShow] = useState(true)
  return (
    <div>
        <button onClick={()=>setShow(!show)}>
            {
                show?"HIDE":"SHOW"
            }
        </button>
        {show&&<p>Hello Guyssssss!</p>}
    </div>
  )
}

export default Toggle