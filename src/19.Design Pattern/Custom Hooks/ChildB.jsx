import React from 'react'
import useCounter from './useCounter';

const ChildB = () => {

    const { count, handleIncrement, handleDecrement } = useCounter();
    
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
        </div>
    )
}

export default ChildB
