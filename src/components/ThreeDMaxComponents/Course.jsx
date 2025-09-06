import React from 'react'
import { pages } from '../../constants/pages'

const Course = () => {
    return (
        <>
            <div>
                <div className=" px-3 sm:px-14 lg:px-20 py-24 sm:py-20 md:py-[120px] bg-black">
                    <div>
                        <h2 className='font-clash font-semibold not-italic text-[28px] md:text-[40px] leading-[100%] tracking-[2%] text-center align-middle uppercase'>Why This <span className='text-yellow'>Course ?</span></h2>
                        <p className="font-inter font-normal not-italic text-[14px] md:text-[18px] leading-[24px] tracking-[0%] text-center align-middle mt-2 sm:mt-3 text-[#B8B8B8]">{pages.ThreeDMax.course_section.p1}<span className="md:block">{pages.ThreeDMax.course_section.p2}</span></p>
                    </div>

                    <div className='mt-14 grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
                        {
                            pages.ThreeDMax.course_section.path_way.map((data, i) => (
                                <div key={i} className='py-[39px] md:py-[71px] px-[24px] bg-[radial-gradient(108.48%_86.25%_at_50.12%_100%,#303030_0%,rgba(0,0,0,0.3)_66.08%)] bg-blend-screen text-center rounded-lg border border-[#323232]'>
                                    <div className='flex justify-center'>
                                        <img src={data.img} alt="" />
                                    </div>
                                    <div className='mt-6'>
                                        <h4>{data.title}</h4>
                                        <p className='mt-2'>{data.para}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Course