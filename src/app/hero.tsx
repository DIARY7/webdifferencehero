import React from 'react'
import Bulle from './hero-components/bulle'
import HeadLine from './hero-components/headline'
import BtnSection from './hero-components/btn-section'

function Hero() {
  return (
    <div className='flex gap-8 flex-col items-center '>
        <Bulle />
        <HeadLine />
        <BtnSection />
    </div>
  )
}

export default Hero