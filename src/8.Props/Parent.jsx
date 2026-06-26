import React from 'react'
import Child from './Child';

const Parent = () => {

    const Data1 = "Starlin";
    const Data2 = "Thoothukudi";

    function handleDark() {
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white'
    }
    return (
        <div>
            <Child name={Data1} place={Data2} dark={handleDark} />
        </div>
    )
}

export default Parent
