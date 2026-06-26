import React from 'react'
import { useNavigate } from 'react-router-dom';
import './index.css'

const Home = () => {

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.clear();
    alert("You are logging out")
    navigate('/')
  }
  return (
    <div className="home">

      <header className="navbar">
        <h2>My Dashboard</h2>

        <button
          className="logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </header>


      <div className="content">
        <h1>Welcome Home 👋</h1>
        <p>
          You are successfully logged in with Firebase Authentication.
        </p>
      </div>

    </div>
  )
}

export default Home
