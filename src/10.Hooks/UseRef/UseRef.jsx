import React, { useRef } from 'react'

const UseRef = () => {

    const nameRef = useRef();
    const emailRef = useRef();

    function handleCollectData() {
        console.log(nameRef.current.value);
        console.log(emailRef.current.value);
    }

    

    return (
        <div>
            <input ref={nameRef} type="text" placeholder='Enter Name' />
            <br />
            <input ref={emailRef} type="text" placeholder='Enter email' />
            <br />
            <button onClick={handleCollectData}>Submit</button>
        </div>
    )
}

export default UseRef
