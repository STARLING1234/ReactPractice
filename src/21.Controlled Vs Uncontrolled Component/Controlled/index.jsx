import React, { useState } from 'react'

const index = () => {

    const [name, setName] = useState('');

    function handleChange(e){
        setName(e.target.value);
        console.log("name",name)
    }

    return (
        <div>
            <input placeholder="Enter name" type='text' value={name} onChange={handleChange}/>
            <h3>My name is : {name}</h3>
        </div>
    )
}

export default index
