import React from 'react'
import ChildC from './ChildC'

const ChildB = ({ name, place }) => {
    return (
        <div>
            <ChildC name={name} place={place}/>
        </div>
    )
}

export default ChildB
