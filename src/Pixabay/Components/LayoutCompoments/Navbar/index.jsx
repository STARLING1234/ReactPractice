import React from "react";
import "./index.css";
import Input from '../../UIComponents/Input'

const index = ({ search, setSearch }) => {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          📸 Image Gallery
        </div>

        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/">Explore</a></li>
          <li><a href="/">Favorites</a></li>
          <li><a href="/">About</a></li>
        </ul>

        <div className="search-box">
          <Input
            placeholder="Search images..."
            search={search}
            setSearch={setSearch}
          />
          {/* <button>Search</button> */}
        </div>
      </nav>
    </>
  );
};

export default index;