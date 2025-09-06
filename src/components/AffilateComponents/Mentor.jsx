import { useContext } from "react";
import { assets } from "../../assets/assets"
import { pages } from "../../constants/pages"
import OurMentor from "./OurMentor"
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { CourseContext } from "../../context/CourseContextProvider";
import IncomeCard from "./IncomeCard";
import Mission from "./Mission";


const Mentor = () => {
    const { scrollLeft, scrollRight, scrollRef } = useContext(CourseContext)
    return (
        <>
            <div>
                <div className=" px-3 sm:px-14 lg:px-20 py-10 sm:py-14 md:py-20 bg-[#0A0A0A]">
                    <div className="mb-[40px] sm:mb-[71px]">
                        <h2 className='font-clash font-semibold not-italic text-[28px] md:text-[40px] leading-[100%] tracking-[2%] text-center align-middle uppercase'>Meet Your <span className='text-yellow'>Mentor</span></h2>
                    </div>


                    <OurMentor mentor_det={pages.marketing_affilate.mentor_section}/>

                    {/* <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 my-7 ">
                        {pages.marketing_affilate.mentor_section.ment_info.map((data, i) => (
                            <div
                                key={i}
                                className="bg-[linear-gradient(180deg,#141414_0%,#212121_100%)] rounded-lg py-[24px] flex flex-col items-center px-3 justify-center"
                            >
                                <p className="text-[#A7A7A7] font-inter font-normal text-[16px] leading-[20px] tracking-[0] text-center align-middle">
                                    {data.head}
                                </p>
                                <div className="flex gap-2 mt-2 items-center">
                                    {data.i && <img src={data.i} alt="" />}
                                    <p className="font-inter font-bold text-[36px] leading-[100%] tracking-[0] text-center align-middle text-yellow">
                                        {data.num}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div> */}

                    <div>
                        <div className="bg-[linear-gradient(95.13deg,#141414_2.62%,#212121_99.45%)] py-6 rounded-lg">


                            <div className="sm:flex items-center justify-between gap-2 px-6">
                                {/* Left Section */}
                                <div className="flex gap-1">
                                    <h2 className="inline font-clash font-semibold text-[24px] leading-[100%] tracking-[0] uppercase">
                                        Still don't believe! Here's the <span className="text-yellow">income proof</span>
                                    </h2>
                                    {/* <img src={assets.verified} alt="Verified" className="w-5 h-5" /> */}
                                </div>

                                {/* Right Section (Navigation Buttons) */}
                                <div className="flex items-center gap-2 mt-5 sm:mt-0">
                                    <button
                                        onClick={() => scrollLeft()}
                                        className="bg-[#1A1A1A] p-2 rounded-full shadow text-white hover:bg-[#2a2a2a] transition"
                                    >
                                        <FaChevronLeft />
                                    </button>
                                    <button
                                        onClick={() => scrollRight()}
                                        className="bg-[#1A1A1A] p-2 rounded-full shadow text-white hover:bg-[#2a2a2a] transition"
                                    >
                                        <FaChevronRight />
                                    </button>
                                </div>
                            </div>

                            <div ref={scrollRef} className="flex overflow-x-auto space-x-3 mt-8 px-3">
                                {
                                    pages.marketing_affilate.mentor_section.income_proof.map((data, i) => (
                                        <IncomeCard data={data} key={i} />
                                    ))
                                }
                            </div>

                        </div>
                    </div>

                     <Mission mission_det={pages.marketing_affilate.mentor_section.mission}/>





                </div>
            </div>
        </>
    )
}

export default Mentor