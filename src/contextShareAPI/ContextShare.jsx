import React, { createContext, useState } from 'react'

//create context
export const searchContext = createContext("")

function ContextShare({children}) {
    //Global state for holding searchKey
    const [searchKey,setSearchKey] = useState("")

  return (
    <div>
        <searchContext.Provider value={{searchKey,setSearchKey}}>
            {children}
        </searchContext.Provider>
    </div>
  )
}

export default ContextShare