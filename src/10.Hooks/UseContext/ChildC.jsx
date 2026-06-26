import React, { useContext } from 'react'
import {Data} from './Parent'

const ChildC = () => {

    const {name,place} = useContext(Data)
  return (
    <div>
        <h1>My name is {name} I am from {place}</h1>
    </div>
  )
}

export default ChildC
