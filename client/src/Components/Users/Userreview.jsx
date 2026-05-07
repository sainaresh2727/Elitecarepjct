import React from 'react'
import bgimage from '../../assets/Images/reviewbg.jpg'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Customer1 from '../../assets/Images/Cus1.jfif'
import Customer2 from '../../assets/Images/Cus2.jfif'
import Customer3 from '../../assets/Images/Cus3.jfif'
import Customer4 from '../../assets/Images/Cus4.jfif'
import Customer5 from '../../assets/Images/Cus5.jfif'
import { FaQuoteLeft } from "react-icons/fa6";

function Userreview() {
  let bgimagestyle={
      background:`linear-gradient(rgba(177, 175, 175, 0.4), rgba(243, 239, 239, 0.4)),url(${bgimage})`,
      backgroundPosition:"center",
      minHeight:"55vh",
      backgroundRepeat:"no-repeat",
      backgroundSize:"cover",
    }
    let customerarray=[
        {
            id:1,
            name:"Ravikumar S",
            review:"Excellent care and friendly staff. The doctors explained everything clearly.",
            star:"⭐⭐⭐⭐⭐",
            img:Customer1
        },
        {
            id:2,
            name:"Priya Sharma S",
            review:"Very clean environment and well-maintained facilities. The staff were polite and the service was quick and efficient.",
            star:"⭐⭐⭐⭐",
            img:Customer5
        },
        {
            id:3,
            name:"Arjun Mehta",
            review:"Highly professional doctors and caring nurses. I received the best treatment and support during my stay.",
            star:"⭐⭐⭐⭐⭐",
            img:Customer2
        },
         {
            id:4,
            name:"Mamitha baiju",
            review:"The hospital provides excellent service with a personal touch. Truly a trustworthy place for healthcare.",
            star:"⭐⭐⭐⭐⭐",
            img:Customer3
        },
         {
            id:5,
            name:"Reshma M",
            review:"Quick diagnosis and effective treatment. The entire process was smooth and hassle-free",
            star:"⭐⭐⭐⭐⭐",
            img:Customer4
        },
    ]
  return (
    <>
    <section style={bgimagestyle} className='py-5' id='reviewcf'>
    <div className="container">
    <div className='text-center'>
    <h1 className='headings'>WHAT OUR PATEINT SAYS</h1>
    <div className="hrline"></div>
    </div>
  <Swiper
  modules={[Autoplay, Pagination, Navigation]}
  spaceBetween={20}
  slidesPerView={1}
  observer={true}
  observeParents={true}
  breakpoints={{
    576: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 4 },
  }}
  loop={true}
  autoplay={{
    delay: 1000,
    disableOnInteraction: false,
  }}
  className="mt-3 swiperreview"
  style={{ width: "100%" }}>
    {
        customerarray.map((x,y)=>{
            return(
            <SwiperSlide className='swiperreview' style={{borderRadius:"16px"}}>
            <div className="card" id='reviewcard'>
            <div className="card-body text-center" id='reviewcardbody'>
            <div className='' id='cnameparent'>
            <div id='cardimagereview'>
            <img src={x.img} alt="" />
            </div>
            <h6 className=''>{x.name}</h6>
            </div>
            <p className='text-muted'>{x.review}</p>
            <p className='star'>{x.star}</p>
            </div>
            {/* <div className='quationparent'>
            <span><FaQuoteLeft className='quationicon'/></span>
            </div> */}
            </div>
            </SwiperSlide>
            )
        })
    }
    </Swiper>
    </div>
    </section>
    </>
  )
}

export default Userreview