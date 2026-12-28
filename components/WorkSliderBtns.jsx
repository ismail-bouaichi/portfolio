"use client";



import React from 'react'
import { useSwiper } from 'swiper/react';

import { PiCaretLeftBold , PiCaretRightBold } from 'react-icons/pi'; 
export const WorkSliderBtns = ({containerStyles,btnStyles,iconStyles}) => {
    const swiper= useSwiper();
  return (
    <div className={containerStyles}>
        <button className={btnStyles} aria-label="Previous project" onClick={()=>swiper.slidePrev()}>
            <PiCaretLeftBold className={iconStyles}/>
        </button>

        <button className={btnStyles} aria-label="Next project" onClick={()=>swiper.slideNext()}>
            <PiCaretRightBold className={iconStyles}/>
        </button>
    </div>
  )
}
