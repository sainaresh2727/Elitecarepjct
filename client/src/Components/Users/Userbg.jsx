import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Bg1 from "../../assets/Images/Bgimg3.jpg";
import Bg2 from "../../assets/Images/Bgimg1.jpg";
import Bg3 from "../../assets/Images/Bgimg2.jpg";
import Bg4 from "../../assets/Images/Bgimg4.jpg";

import { FaCalendarCheck } from "react-icons/fa";
import { PiSiren } from "react-icons/pi";

function Userbg() {

  const slideStyle = (img) => ({
    minHeight: "100vh",
    backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${img})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display:"flex",
    alignItems:"center"
   });

  return (
    <section className="container-fluid p-0" id="bgherocf">
    <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}>

    <SwiperSlide style={slideStyle(Bg1)} className="swipercontentgp">
    <div className="container bgcontent">
    <h1>ADVANCED HEALTHCARE <br /> FOR BETTER TOMMORROW</h1>
    <p>Delivering Trusted and Compassionate Care through Advanced Medical Technology 
    and Highly Experienced Professionals. We are Committed to Providing Personalized 
    Treatment, Ensuring Safety, Comfort, and Faster Recovery for Every Patient.</p>
    <div className="bgcontentbtns">
    <button className="appoinmentbtnbg">Book Appoinment <FaCalendarCheck/></button>
    <button className="emergencyhelpbtn">Emergency Help <PiSiren /></button>
    </div>
    </div>
   </SwiperSlide>
   
   {/* SWIPER 2 */}
   <SwiperSlide style={slideStyle(Bg2)} className="swipercontentgp">
   <div className="container bgcontent">
   <h1>TRUSTED HEALTHCARE  <br /> FOR YOUR FAMILY</h1>
    <p>With years of experience and a commitment to excellence, we deliver reliable and compassionate healthcare services for individuals and families. Our team of specialists combines advanced medical technology with personalized treatment plans to ensure the best possible outcomes for every patient.</p>
    <div className="bgcontentbtns">
    <button className="appoinmentbtnbg">Book Appoinment <FaCalendarCheck/></button>
    <button className="emergencyhelpbtn">Emergency Help <PiSiren /></button>
    </div>
    </div>
   </SwiperSlide>

    {/* SWIPER 3 */}
   <SwiperSlide style={slideStyle(Bg3)} className="swipercontentgp">
   <div className="container bgcontent">
   <h1>ADVANCED MEDICAL SERVICES</h1>
   <p>Our hospital is equipped with state-of-the-art medical infrastructure and cutting-edge technology to provide accurate diagnosis and effective treatment. From routine checkups to complex procedures, we focus on delivering high-quality healthcare with precision, safety, and care.</p>
    <div className="bgcontentbtns">
    <button className="appoinmentbtnbg">Book Appoinment <FaCalendarCheck/></button>
    <button className="emergencyhelpbtn">Emergency Help <PiSiren /></button>
    </div>
    </div>
   </SwiperSlide>

   {/* SWIPER 4 */}
    <SwiperSlide style={slideStyle(Bg4)} className="swipercontentgp">
   <div className="container bgcontent">
   <h1>24/7 EMERGENCY CARE</h1>
   <p>We are dedicated to providing uninterrupted, Round in Clock emergency medical services with a team of highly skilled doctors and modern life-saving equipment. Our hospital ensures immediate attention, rapid response, and compassionate care whenever you need it, making your safety and well-being our top priority at all times.</p>
    <div className="bgcontentbtns">
    <button className="appoinmentbtnbg">Book Appoinment <FaCalendarCheck/></button>
    <button className="emergencyhelpbtn">Emergency Help <PiSiren /></button>
    </div>
    </div>
   </SwiperSlide>

   </Swiper>
    </section>
  );
}

export default Userbg;