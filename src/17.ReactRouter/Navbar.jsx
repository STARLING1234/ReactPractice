import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <Link to={'/'} className='mx-3'>Home</Link>
      <Link to={'/about'} className='mx-3'>About</Link>
      <Link to={'/contact'} className='mx-3'>Contact</Link>
    </div>
  )
}

export default Navbar
