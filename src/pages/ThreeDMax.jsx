import React from 'react'
import Hero from '../components/ThreeDMaxComponents/Hero'
import SoftwareScroll from '../components/ThreeDMaxComponents/SoftwareScroll'
import Course from '../components/ThreeDMaxComponents/Course'
import Mentor from '../components/ThreeDMaxComponents/Mentor'
import StudentsSay from '../components/HomeComponents/StudentsSay'
import AffiliateReview from '../components/AffilateComponents/AffiliateReview'
import { pages } from '../constants/pages'
import AboutUs from '../components/HomeComponents/AboutUs'
import FreAQ from '../components/AffilateComponents/FreAQ'
import PassiveIncome from '../components/AffilateComponents/PassiveIncome'
import OfferBanner from '../components/OfferBanner'
import BestMentors from '../components/BestMentors'



const ThreeDMax = () => {
  return (
    <>
      <Hero />
      <BestMentors/>
      <SoftwareScroll />
      <Course />
      <Mentor mentor={pages.ThreeDMax.mentor_section} />
      <StudentsSay students_say={pages.ThreeDMax.students_say_video} />
      <AffiliateReview review={pages.ThreeDMax.course_review} />
      <PassiveIncome p_income={pages.ThreeDMax.passive_income} />
      <AboutUs />
      <FreAQ data={pages.ThreeDMax.FAQ} />
      <div className="fixed bottom-0 left-0 w-full z-[1]">
        <OfferBanner offer_detail={pages.marketing_affilate.OfferBanner} />
      </div>
    </>
  )
}

export default ThreeDMax