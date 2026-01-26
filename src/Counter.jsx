import React, { useContext, useEffect, useState } from 'react'
import { MdOutlineWbSunny } from "react-icons/md";
import ThemeContext from './hook/themeContext';
import DataContext from './hook/dataContext';


const Counter = () => {
    const [savedCount, setSavedCount]=useState(0)
    const [count, setCount]=useState(0);
   const {name, setName}=useContext(DataContext);
   const  {theme, setTheme}=useContext(ThemeContext)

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
                <button className='quick-toggle-btn' onClick={themeSwitcher}> <MdOutlineWbSunny /> </button>
            </div>
      <button onClick={increment}> + </button>
      <p> 
        {count}
        </p>
      <button onClick={decrement}> - </button>
        <br/>
      <button onClick={remember}> {name} </button>
      <p>{savedCount}</p>

    </div>
  )
}

export default Counter
