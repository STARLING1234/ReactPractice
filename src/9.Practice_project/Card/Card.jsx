import React from "react";
import "./Card.css";

const Card = () => {
  const products = [
  {
    title: "MacBook Air",
    desc: "Supercharged by M3 chip.",
    img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1200&auto=format&fit=crop",
    btn: "Buy Now",
  },
  {
    title: "iPad Pro",
    desc: "Thin. Light. Powerful.",
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1200&auto=format&fit=crop",
    btn: "Explore",
  },
  {
    title: "Apple Watch",
    desc: "Your fitness partner.",
    img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1200&auto=format&fit=crop",
    btn: "Shop",
  },
];

  return (
    <section className="card-section">
      <h2 className="section-title">Explore Products</h2>

      <div className="card-container">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.title} className="card-img" />

            <div className="card-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>

              <button>{item.btn}</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Card;