import React from 'react'
import { useContext } from 'react'
import DataContext from '../hook/dataContext';

const MoreData = () => {
    const {name, setName} = useContext(DataContext);
  return (
    <div>
      {name} from the moredata component
    </div>
  )
}

export default MoreData
