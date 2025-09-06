import React from 'react'
import StatsSection from './StatsSection'
import MentorsRun from './MentorsRun'

const Hero = () => {
  return (
    <>
      <div>
        <div className='px-3 sm:px-14 lg:px-20'>
          <div className='pt-4 sm:pt-12 md:pt-16 lg:pt-24'>
            <h1 className='font-clash text-[40px] sm:text-[47px] md:text-[57px]  lg:text-[70px] xl:text-[84px] text-white leading-[41px] sm:leading-[55px] md:leading-[67px] lg:leading-[80px] xl:leading-[92px] font-semibold text-center '><span className='block text-yellow'>Industry Specialized</span> Top Creator Mentors </h1>
            <p className='mt-3 font-inter text-[14px] md:text-[20px] leading-tight font-normal text-center text-[#DBDBDB]'> <span className='xl:block'>Countless individuals have experienced life-changing growth thanks to guidance from creator mentors.</span> You could be one of them!</p>
          </div>
        </div>
        <StatsSection />
        <MentorsRun />
        <div
          className="border-[4px] border-solid"
          style={{
            borderImageSource: 'radial-gradient(48.58% 104146.22% at 51.42% 0%, #FFFFFF 0%, #FFE100 36.54%, #786A00 66.83%, #271800 100%)',
            borderImageSlice: 1,
          }}
        ></div>
      </div>
    </>
  )
}

export default Hero