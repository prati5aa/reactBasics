import React, { useEffect, useState } from 'react'

const Counter = () => {
    const [count, setCount]=useState(0);
   const increment=()=>setCount(count+1);
   const decrement=()=>setCount(count-1);

   useEffect(()=>{
    localStorage.setItem("counterValue",count.toString());
    console.log("count changed:", count);
   },[count])   

  return (
        <div>

      <button onClick={increment}> + </button>
      <p> 
        {count}
        </p>
      <button onClick={decrement}> - </button>
    </div>
  )
}

export default Counter
