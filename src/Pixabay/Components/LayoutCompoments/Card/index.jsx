import React, { useEffect, useState } from 'react'
import './index.css'
import Pagination from '../Pagination'

const index = ({ search }) => {

    const [data, setData] = useState([]);
    const [totalHits, setTotalHits] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);

    const perPage = 10;

    useEffect(() => {
        fetch(`https://pixabay.com/api/?key=56246764-5284f106cff7603276444c9a6&q=${search}&image_type=photo&page=${currentPage}&per_page=${perPage}`)
            .then(res => res.json())
            .then((d) => {
                setData(d.hits);
                setTotalHits(d.totalHits);
            });
    }, [search, currentPage]);

    const totalPages = Math.ceil(
        totalHits / perPage
    );

    const handlePrev = () => {
        setCurrentPage((prev) => prev - 1);
    };

    const handleNext = () => {
        setCurrentPage((prev) => prev + 1);
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [search]);

    return (
        <div>
            <div className="gallery">
                {data?.map((item) => (
                    <div className="card" key={item.id}>
                        <img
                            src={item.webformatURL}
                            alt={item.tags}
                        />

                        {/* <div className="card-content">
                            <h4>{item.user}</h4>
                            <p>❤️ {item.likes}</p>
                            <p>👁 {item.views}</p>
                        </div> */}
                    </div>
                ))}
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPrev={handlePrev}
                onNext={handleNext}
            />
        </div>
    )
}

export default index
