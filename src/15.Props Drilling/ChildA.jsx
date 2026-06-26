import React from 'react'
import ChildB from './ChildB'


const ChildA = ({name,place}) => {
  return (
    <div>
        <ChildB name={name} place={place}/>
    </div>
  )
}

export default ChildA
