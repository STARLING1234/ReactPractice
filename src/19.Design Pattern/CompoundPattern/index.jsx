import React from 'react'
import { Card, CardTitle, CardImage, CardDescription } from './Card'
import useFetch from '../Custom Hooks/useFetch'

const index = () => {

    const { data } = useFetch({ url: "https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline" });

    return (
        <div className="card-container">
            {
                data?.map((item, index) => {
                    return (
                        <Card key={item.id}>
                            <CardTitle title={item.name} />
                            <CardImage image={item.image_link} />
                            <CardDescription desc={item.description} />
                        </Card>
                    )
                })
            }
        </div>
    )
}

export default index
