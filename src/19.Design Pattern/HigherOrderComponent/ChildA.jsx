import React from 'react'
import WithCounter from './WithCounter'

const ChildA = ({ count, handleIncrement, handleDecrement }) => {
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
        </div>
    )
}

export default WithCounter(ChildA)
