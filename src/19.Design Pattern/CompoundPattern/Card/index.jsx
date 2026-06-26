import React from 'react'
import './index.css'

export const Card = ({ children }) => {
    return (
        <div className='card'>
            {children}
        </div>
    )
}

export const CardTitle = ({ title }) => {
    return (
        <div className='card-title'>
            {title}
        </div>
    )
}

export const CardImage = ({ image }) => {
    return (
        <img src={image} alt="" />
    )
}

export const CardDescription = ({ desc }) => {
    return (
        <div className='card-desc'>
            {desc}
        </div>
    )
}

