import React from 'react'
import ChildA from './ChildA';

const Parent = () => {
    const name = "Starlin";
    const place = "Tamilnadu"
    return (
        <div>
            <ChildA name={name} place={place}/>
        </div>
    )
}

export default Parent
