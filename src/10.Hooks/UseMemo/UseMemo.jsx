import React, { useMemo, useState } from 'react'

const UseMemo = () => {
    const [add,setAdd] = useState(0);
    const [sub,setSub] = useState(0);

    function handleIncrement(){
        setAdd(add+1);
    }

    function handleDecrement(){
        setSub(sub-1);
    }

    const handleMultiple = useMemo(()=> {
        return add*2
    },[add]);

    return (
        <div>
            <h1>{add}</h1>
            <h1>{sub}</h1>
            <h1>{handleMultiple}</h1>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
        </div>
    )
}

export default UseMemo
