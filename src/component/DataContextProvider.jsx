import React from 'react'
import DataContext from '../hook/dataContext'

const DataContextProvider = ({ children, value }) => {
  return (
    <div>
      <DataContext.Provider value={value}>
        {children}
      </DataContext.Provider>
    </div>
  )
}

export default DataContextProvider
