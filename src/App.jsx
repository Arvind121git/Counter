import React, { useState } from 'react';

const App = () => {
  const [num, setNum] = useState(0);

  function increase() {
    setNum(num + 1);
  }

  function deincrease() {
    setNum(num - 1);
  }

  function jumpNum() {
    setNum(num + 5);
  }

  function reset() {
    setNum(0);
  }

  return (
    <div>
      <h1>{num}</h1>

      <button onClick={increase}>Increase</button>
      <button onClick={deincrease}>Decrease</button>
      <button onClick={jumpNum}>Jump by 5</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default App;
