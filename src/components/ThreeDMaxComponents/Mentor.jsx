import React from 'react'
import OurMentor from '../AffilateComponents/OurMentor'
import Mission from '../AffilateComponents/Mission'

const Mentor = ({mentor}) => {
    return (
        <>
            <div className='px-3 sm:px-14 lg:px-20  bg-black'>
                <OurMentor mentor_det={mentor} />
                <Mission mission_det={mentor.mission} />
            </div>
        </>
    )
}

export default Mentor