import React, { useState } from 'react'
import Home from './Home'
import Scroll from './scroll'
import Form from './form'
import Counter from './Counter'
import "./App.css"
import Data from './component/Data'

import DataContextProvider from './component/DataContextProvider'
const App = () => {
  const [name, setName]=useState("ram")
  return (
    <div className='app'>
     <DataContextProvider value={{name,setName}}>
     <Counter/> 
     <Data/>
     </DataContextProvider>
     <Scroll/>
    </div>
  )
}

export default App
