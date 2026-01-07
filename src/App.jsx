// import React, { useState } from 'react';
// import { React, useState } from 'react';
import React  from 'react';
import { useState } from 'react';
const App = () => {
  // const [num, setNum] = useState(10); 
  // function changeNum(){
  //   setNum++;
  // }

   const [num, setNum] = useState(0);
   function increase(){
    setNum(num + 1);
   }
   function deincrease(){
    setNum(num -1);
   }
   function jumpNum(){
    setNum(num + 5);
   }

   function reset(){
    setNum(0);
   }
  return(
    
    <div>
      {/* <h1>Value of num is{num}</h1>
      <button onClick={changeNum}>Click</button> */}
        <h1>{num}</h1> 
      <button onClick={increase}>increase</button>
      
      <button onClick={deincrease}>deincrease</button>
      <button onClick={jumpNum}>jump by 5</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
export default App;