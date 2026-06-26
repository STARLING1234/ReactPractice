import React, { createContext } from 'react'
import ChildC from './ChildC';

const Data = createContext();

const Parent = () => {

    const name = "Starlin"
    const place = "Tamilnadu"

    return (
        <div>
            <Data.Provider value={{place,name}}>
                <ChildC />
            </Data.Provider>
        </div>
    )
}

export {Data}
export default Parent
