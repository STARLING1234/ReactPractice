import React from "react";
import "./Hero.scss";

const Hero = () => {
  return (
    <section className="hero">

      <div className="overlay"></div>

      <div className="hero-content">
        <span className="hero-tag">New</span>

        <h1>
          iPhone 16 Pro
        </h1>

        <h3>
          Built for Apple Intelligence.
          <br />
          Powerful. Elegant. Revolutionary.
        </h3>

        <div className="hero-buttons">
          <button className="learn-btn">
            Learn More
          </button>

          <button className="buy-btn">
            Buy
          </button>
        </div>

        <p className="hero-text">
          Available now with exciting offers and trade-in options.
        </p>
      </div>

      <div className="hero-gradient"></div>

    </section>
  );
};

export default Hero;