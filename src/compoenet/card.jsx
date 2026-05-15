import { useState } from 'react';

export const Counter = () => {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function increaseBy5() {
    setCount(count + 5);
  }

  function decreaseBy5() {
    if (count >= 5) {
      setCount(count - 5);
    } else {
      setCount(0);
    }
  }

  return (
    <>
      <h1>Count {count}</h1>

      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>

      <button onClick={increaseBy5}>Increase by 5</button>
      <button onClick={decreaseBy5}>Decrease by 5</button>

      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
};

export default Counter