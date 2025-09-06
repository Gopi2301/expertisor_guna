import Marquee from 'react-fast-marquee'
import { pages } from '../../constants/pages'
import Review from './Review'

const AffiliateReview = ({review}) => {
  return (

    <div className='my-14'>
      <Marquee speed={"50"} pauseOnHover className="[&>div]:flex [&>div]:items-stretch "
      >
        {
          review.map((data, i) => (
            <Review data={data} key={i}/>
          ))
        }
      </Marquee>
    </div>
  )
}

export default AffiliateReview




