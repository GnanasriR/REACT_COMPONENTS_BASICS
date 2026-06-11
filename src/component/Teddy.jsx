import React from 'react';
import teddy from './teddy';

function Teddy() {
  return (
    <div>
      <h1>TEDDY BEARS</h1>

      {teddy.map((item, index) => (
        <article key={index}>
          <img src={item.pic} alt="Teddy Bear" width="200" />
          <p>{item.colour}</p>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export default Teddy;