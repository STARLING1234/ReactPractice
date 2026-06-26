import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import LoadingBar from './LoadingSpinner'
import Skeleton from '../23.SkeletonHome'

const index = () => {
    const Home = lazy(()=> import('./Home'));
    const About = lazy(() => import('./About'))

    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path='/' element={
                    <Suspense fallback={<Skeleton/>}>
                        <Home/>
                    </Suspense>
                } />
                <Route path='/about' element={
                    <Suspense fallback={<LoadingBar/>}>
                        <About/>
                    </Suspense>
                } />
            </Routes>
        </BrowserRouter>
    )
}

export default index
