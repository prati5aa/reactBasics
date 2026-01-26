import React from 'react'
import MoreData from './MoreData'
import { useContext } from 'react'
import DataContext from '../hook/dataContext';

const Data = () => {
    const {name, setName} = useContext(DataContext);

  return (
    <div>
         {name} from the data component
         <button onClick={() => setName("Sweta")}>
                Change to Sweta
            </button>
      <MoreData/>
    </div>
  )
}

export default Data
