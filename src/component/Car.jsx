import React from 'react'
import girl from '../assets/girl.png'
function Car() {
    const car = {
        model:"blahhblahhh420",
        Brand : "blaaaahhhhhhh&CO",
        Colour : "Black",
        pic:girl
    }
  return (
   <div> <h3>
        CAR DETAILS
    </h3>
        <img src={car.pic} height="400px" width="400px"/>

    <p>Model :{car.model}</p>
    <p>Brand : {car.Brand}</p>
    <p>Colour :{car.Colour}</p>
    </div>
  )
}

export default Car