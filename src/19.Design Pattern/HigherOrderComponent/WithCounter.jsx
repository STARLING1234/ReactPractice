import React, { useState } from 'react'

const WithCounter = (OriginalComponent) => {

    function NewComponent() {
        const [count, setCount] = useState(0);

        function handleIncrement(){
            setCount(count+1)
        }

        function handleDecrement(){
            setCount(count-1)
        }

        return (
            <OriginalComponent count={count} handleIncrement={handleIncrement} handleDecrement={handleDecrement}/>
        )
    }
    return NewComponent
}

export default WithCounter
