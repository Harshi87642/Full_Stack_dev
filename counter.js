import React, { useState } from 'react';

const Counter = () => {

  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(count * 2)}>Double</button>
      <button onClick={() => setCount(0)}>Reset</button>

      {count < 0 && <p>The count cannot be less than 0!</p>}
      {count === 0 && <p>Count is at the initial value!</p>}
    </div>
  );
};

export default Counter;