import React, { useEffect, useState } from 'react'
import './UseEffect.css'

const UseEffect2 = () => {

    const [count, setCount] = useState(0);
    const [input, setInput] = useState("");

    useEffect(() => {
        document.title = `${count}`
        console.log("Can u see my rendering");
    }, [count]);

    function handleClick() {
        setCount(count + 1);
    }


    return (
        <div>
            <h1>{count}</h1>
            <h1>{input}</h1>
            <input type="text" onChange={(e) => setInput(e.target.value)} />
            <br />
            <button onClick={handleClick}>Increment</button>
        </div>
    )
}

export default UseEffect2
