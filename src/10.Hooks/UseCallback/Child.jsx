import React from 'react'

const Child = ({learning}) => {
    console.log("Child Rendering");
    
    return (
        <div>
            Child
        </div>
    )
}

export default React.memo(Child)
