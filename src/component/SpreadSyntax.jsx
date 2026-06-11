import React, { useState } from 'react'

function SpreadSyntax() {
    const[user,setUser] = useState({name:'',age:''})
  return (
    <div>
    <input type='text' placeholder='enter name' onChange={(e)=>setUser({...user,name:e.target.value})}></input>
    <input type='number' placeholder='enter age' onChange={(e)=>setUser({...user,age:e.target.value})}></input>
    <p>YOUR NAME: {user.name}</p>
    <p>YOUR AGE: {user.age}</p>
    </div>
  )
}

export default SpreadSyntax