import React from "react";
import Lottie from "lottie-react";
import animationData from "../../Amazon selling cart.json";
import { pages } from "../../constants/pages";
import StartButton from "../StartButton";
import Download from "../ThreeDMaxComponents/Download";

const AmazonAnimation = () => {
  return (
    <div className="relative w-full flex items-center justify-center ">
      {/* Background animation */}
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        className=" w-full "
      />

      {/* Content overlay */}
        <div className='px-3 sm:px-14 lg:px-20 absolute top-0 flex flex-col justify-start items-center mt-24 w-full'>
          <div className='flex justify-center'>
            <div className=' p-2 bg-[#02020299] border border-[#FFFFFF] rounded-lg'>
              <p><span className="text-yellow">{pages.Amazon_page.hero_section.icon.highlight}</span> {pages.Amazon_page.hero_section.icon.para}</p>
            </div>
          </div>


          <div className='my-5 md:my-10'>
            <h2 className='font-clash font-semibold text-[28px] md:text-[35px] lg:text-[50px] leading-tight tracking-[0%] text-center'>Unlock the <span className="text-yellow">Secrets</span> to a <span className="lg:block">Profitable Amazon Business</span></h2>
            <p className='mt-3 md:mt-5 font-inter font-normal text-[14px] sm:text-[20px] leading-tight tracking-[0%] text-center text-[#DBDBDB]'>{pages.ThreeDMax.hero_section.para}</p>
          </div>

          <div className='sm:flex-row flex flex-col   justify-center gap-3 w-full'>
            <StartButton />

            <Download />
          </div>



          <div className="flex justify-center sm:gap-2 flex-wrap mt-4">
            {pages.Amazon_page.hero_section.features.map((data, i) => (
              <div key={i} className="flex items-center gap-2 p-2">
                <img src={data.i} alt="" />
                <p className="font-inter font-normal text-[14px] sm:text-[16px] leading-[20px] whitespace-nowrap">
                  {data.para}
                </p>
              </div>
            ))}
          </div>




        </div>
    </div>
  );
};

export default AmazonAnimation;





