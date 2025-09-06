import React from 'react'
import Heading from '../Heading'
import { pages } from '../../constants/pages'

const Mentors = () => {
    return (
        <div>
            <div className='py-[80px] md:py-[160px] px-3 sm:px-14 lg:px-20'>
                <Heading head={pages.become_mentors.wall_of_mentors.title} highlights={pages.become_mentors.wall_of_mentors.highlights} p1={pages.become_mentors.wall_of_mentors.p1} p2={pages.become_mentors.wall_of_mentors.p2} />

                <div className='mt-[32px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-4 lg:gap-5'>
                    {pages.become_mentors.wall_of_mentors.mentors.map((data, i) => (
                        <div className='relative border border-[#323232] rounded-lg bg-[radial-gradient(191.1%_153.45%_at_14.26%_121.55%,#705900_0%,rgba(0,0,0,0.3)_66.08%)] bg-black bg-blend-screen'>
                            <div className='flex justify-center'>
                            <img src={data.img} alt="" />

                            </div>
                                <p className='absolute bottom-7 left-1/2 -translate-x-1/2 font-clash font-semibold text-[25px] sm:text-[28px] lg:text-[31px] leading-[100%] tracking-normal text-center uppercase'>{data.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Mentors