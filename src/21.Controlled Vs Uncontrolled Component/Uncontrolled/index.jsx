import React, { useRef, useState } from 'react'

const index = () => {

    const name = useRef()

    function handleSubmit(e) {
        e.preventDefault();
        alert(name.current.value)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">User Name</label>
                <input ref={name} placeholder="Enter user name" type='text' />
                <button>Submit</button>
            </form>
        </div>
    )
}

export default index
