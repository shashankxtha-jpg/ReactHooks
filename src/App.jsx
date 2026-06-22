import React, { useState } from "react";


const App = () => {

const increaseValue = () => {
  setNum(num+1)
};
  const [num, setNum] = useState(0);

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseValue}>Increase</button>
      <button
        onClick={() => {
          setNum(num-1)
        }}
      >
        Decrease
      </button>
    </div>
  );
};

export default App;
