import React, { useCallback, useState } from 'react'
import Child from './Child';

const UseCallback = () => {

    const [count,setCount] = useState(0);

    function handleIncr(){
        setCount(count+1);
    }

    const learning = useCallback(()=>{

    },[]);
    
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={handleIncr}>Incre</button>
            <Child learning={learning}/>
        </div>
    )
}

export default UseCallback
