import React, { useState } from 'react'
import Data from './data.json'

const Pagination = () => {

    const recordsPerPage = 10;
    const totalPage = Math.ceil(Data.length/recordsPerPage);
    const [currentPage,setCurrentPage] = useState(1)

    function getRecords(){
        const startIndex = (currentPage-1) * recordsPerPage;
        const endIndex = startIndex + recordsPerPage;
        return Data.slice(startIndex,endIndex);
    }

    function handlePrev(){
        setCurrentPage(currentPage-1);
    }

    function handleNext(){
        setCurrentPage(currentPage+1);
    }

    return (
        <div>
            <table border={1} cellPadding={10} cellSpacing={0}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    {getRecords().map((item,index)=>{
                        return(
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.place}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
            <button disabled={currentPage===1} onClick={handlePrev}>Prev</button>
            <span>{currentPage}/{totalPage}</span>
            <button disabled={currentPage===totalPage} onClick={handleNext}>Next</button>
        </div>
    )
}

export default Pagination
