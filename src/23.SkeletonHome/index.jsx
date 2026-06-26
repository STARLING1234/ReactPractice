import React from 'react'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const index = () => {
    return (
        <div>
            <div style={{ padding: "20px" }}>
                <Skeleton height={40} width={200} />
                <Skeleton count={5} style={{ marginTop: "10px" }} />
            </div>

            <SkeletonTheme baseColor="#44e11c" highlightColor="#444">
                <p>
                    <Skeleton count={3} />
                </p>
            </SkeletonTheme>
        </div>
    )
}

export default index
