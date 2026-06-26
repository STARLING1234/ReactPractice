import React, { useEffect, useState } from 'react'
import './UseEffect.css'

const UseEffect = () => {

    const [data, setData] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(d => setData(d))
    }, []);


    return (
        <div className='App'>
            {
                data.map((item, index) => {
                    return (
                        <div className="card" key={item.id}>
                            <img src={item.image} alt={item.title} />
                            <h3>{item.title}</h3>
                            <p>₹{item.price}</p>
                            <p>⭐ {item.rating.rate}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default UseEffect
