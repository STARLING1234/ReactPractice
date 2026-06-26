import React, { useState } from 'react'

const UseState = () => {

  const [name,setName] = useState('');
  const [count,setCount] = useState(0);
  const [open,setOpen] = useState(false);

  function handleChange(e){
    setName(e.target.value)
  }

  function handleIncrement(){
    setCount(count+1)
  }

  function handleToggle(){
    setOpen(!open);
  }

  return (
    <div>
      <input type="text" onChange={handleChange}/>
      <h1>My name is {name}</h1>
      <h1>{count}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleToggle}>Open</button>
      {open && (
        <div>
          <h1>Can you see me</h1>
          <button onClick={handleToggle}>Close</button>  
        </div>
      )}
    </div>
  )
}

export default UseState;
