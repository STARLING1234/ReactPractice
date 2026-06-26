import React, { useContext, useState } from 'react'
import { ThemeData } from './Hero'

const Navbar = () => {

    const {theme,handleTheme} = useContext(ThemeData);
    
    return (
        <div>
            <button onClick={handleTheme}>{theme}</button>
        </div>
    )
}

export default Navbar
