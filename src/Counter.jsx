import React, { useEffect, useState } from 'react'
import { MdOutlineWbSunny } from "react-icons/md";


const Counter = () => {
    const [savedCount, setSavedCount]=useState(0)
    const [count, setCount]=useState(0);
    const [theme, setTheme]=useState("light");

    const themeSwitcher=()=>{
        if(theme==="light"){
            setTheme("dark");
            document.body.style.backgroundColor="black";
            document.body.style.color="white";
        }else{
            setTheme("light");
            document.body.style.backgroundColor="white";
            document.body.style.color="black";
        }
    }

   const increment=()=>setCount(count+1);
   const decrement=()=>setCount(count-1);
    
   const remember=()=> {
    let temp = localStorage.getItem("counterValue");
    setSavedCount(temp);
    }


   useEffect(()=>{
    localStorage.setItem("counterValue",count.toString());
    console.log("count changed:", count);
   },[count])   

  return (
        <div>
            <div >
                <button onClick={themeSwitcher}> <MdOutlineWbSunny /> </button>
            </div>
      <button onClick={increment}> + </button>
      <p> 
        {count}
        </p>
      <button onClick={decrement}> - </button>
        <br/>
      <button onClick={remember}> remember </button>
      <p>{savedCount}</p>

    </div>
  )
}

export default Counter
