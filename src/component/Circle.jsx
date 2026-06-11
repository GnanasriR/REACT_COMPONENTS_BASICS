import React from 'react'

function radiusCalc(radius){
    return 3.14*radius*radius;
}
function Circle() {
  return (
<h2>
    Area:{radiusCalc(5)}
</h2>  )
}

export default Circle