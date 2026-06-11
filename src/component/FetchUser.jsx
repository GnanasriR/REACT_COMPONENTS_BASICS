import React, { useEffect, useState } from 'react'

function FetchUser() {
    const[user,setUser] = useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users").then(response => response.json())
        .then(data => setUser(data))
    });
  return (
    <div>
        <table border='2' cellPadding="10" cellSpacing="0" >
            <thead>
                <tr>
                    <th>USER ID</th>
                    <th>NAME</th>
                   <th>USERNAME</th>
                   <th>EMAIL</th>
                   <th>ADDRESS</th>
                </tr>
            </thead>
        <tbody>
        {user.map((u, index)=>(
           <tr  key={index}>
            <td>{u.id}</td>
            <td>{u.name}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
             <td>{u.address.street},{u.address.suite},{u.address.city}
                ,{u.address.zipcode}
             </td>

              </tr>
        ))    
  }</tbody>
 </table>
     
    </div>
  )
}

export default FetchUser