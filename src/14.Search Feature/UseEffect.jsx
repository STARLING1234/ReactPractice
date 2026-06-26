import React, { useEffect, useState } from 'react'
import './UseEffect.css'

const UseEffect = () => {
    const [data, setData] = useState([]);
    const [search,setSearch] = useState('');
    const [debounce,setDebounce] = useState('');
    const [filter,setFilter] = useState('');

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(d => setData(d))
    }, []);

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setDebounce(search)
        },3000)
        return ()=>{
            clearTimeout(timer);
        }
    },[search]);

    return (
        <div className='Main-App'>
            <input placeholder='Search Data' onChange={(e) => setSearch(e.target.value)} />
            <select onChange={(e)=> setFilter(e.target.value)}>
                <option value="">All</option>
                <option value="men's clothing">Men's Product</option>
                <option value="women's clothing">Women's Product</option>
                <option value="electronics">Electronics</option>
                <option value="jewellery">Jewellery</option>
            </select>

            <div className='App'>
                {
                    data.filter((item,index)=> item.title.toLowerCase().includes(debounce.toLowerCase())
                    && 
                    (filter === '' || item.category === filter))
                    .map((item, index) => {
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
        </div>
    )
}

export default UseEffect
