import React, { useId } from 'react'

const UseId = () => {
    const id1 = useId();
    const id2 = useId();

    return (
        <div id={id1}>
            <div id={id2}>
                Use ID
            </div>
        </div>
    )
}

export default UseId
