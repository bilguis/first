// import React, { useState } from 'react';
import { useState } from 'react';
  function Button({label}) {
    const [count, setCount] = useState(0);
    const handClick = () => {
      setCount(count +1);
    };
  return (
    <div >
      <h1>exercice</h1>
    <button onClick={handClick}>
      {label} - {count}
    </button>
    </div>
  );
}
export  default Button;