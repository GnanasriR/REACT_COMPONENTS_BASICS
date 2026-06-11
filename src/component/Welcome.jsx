import React from 'react'

function Welcome(props) {
  return (
    <div><h1> Welcome to KCE! </h1>
    <p>This is {props.name}, Department of {props.dept},{props.year}</p></div>

  )
}

export default Welcome