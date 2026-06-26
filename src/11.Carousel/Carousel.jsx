import React, { useState } from 'react'
import './Carousel.css';

const Carousel = () => {

    const images = ['https://akamaividz2.zee5.com/image/upload/w_899,h_506,c_scale,f_avif,q_auto:eco/resources/0-0-1z5954042/app_cover/1920x1080appcoverf3248a4b121c415d98df5e203bb8fea8ae7b562e8d8145c68efa6a6209f379c2.jpg','https://akamaividz2.zee5.com/image/upload/w_899,h_506,c_scale,f_avif,q_auto:eco/resources/0-101-10z5971459/app_cover/1920x1080appcover22dac113050a43d182bed76fd0a18cc18f01bcb03829494b853a109af95afbaa.jpg','https://akamaividz2.zee5.com/image/upload/w_899,h_506,c_scale,f_avif,q_auto:eco/resources/0-6-4z5765779/app_cover/1920x1080appcoverffde79b428ac4da788756d618c66e852a46b0d72ccb84b318518c53b241d6578.jpg'];

    const [currentIndex,setCurrentIndex] = useState(0);

    function handleNext(){
        setCurrentIndex((currentIndex+1)%images.length)
    }

    function handlePrev(){
        setCurrentIndex(((currentIndex - 1)+images.length)%images.length)
    }
    return (
        <div className='Slider'>
            <button onClick={handlePrev}>&lt;</button>
            <img src={images[currentIndex]} alt="" />
            <button onClick={handleNext}>&gt;</button>
        </div>
    )
}

export default Carousel
