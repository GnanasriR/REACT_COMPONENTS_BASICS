import React from 'react'

function Greeting() {
    // This correctly gets a number between 0 and 23
const hour = new Date().getHours(); 
const greeting = hour < 12 ? "GOOD MORNING!" : hour < 17 ? "GOOD AFTERNOON!" : "GOOD EVENING!";

  return (
    <h1>HIIIII, {greeting}😘❤️</h1>
  )
}

export default Greeting