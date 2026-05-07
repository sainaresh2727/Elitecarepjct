import React from 'react'
import bgimage from '../../assets/Images/Aboutusbg.jpg'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import doctor1 from '../../assets/Images/doctorimg1.png'
import doctor2 from '../../assets/Images/doctorimg2.png'
import doctor4 from '../../assets/Images/doctorimg4.png'
import doctor5 from '../../assets/Images/doctorimg5.png'
import doctor6 from '../../assets/Images/doctorimg6.png'
import doctor3 from '../../assets/Images/Doctor3.png'

import { IoTelescopeOutline } from "react-icons/io5";
import { FaBullseye } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";

function Usersabout() {
 let style={
    background:`url(${bgimage})`,
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    minHeight:"100vh",
    backgroundPosition:"center",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
 }
 let imagearray=[
    doctor1,
    doctor3,
    doctor4,
    doctor5,
    doctor6,
    doctor2
 ]

 let foundationarray=[
  {
    id:1,
    Title:"Our Mission",
    icon:IoTelescopeOutline ,
    content:"To provide quality healthcare with compassion, advanced technology, and patient-first care."
  },
   {
    id:2,
    Title:"Our Vision",
    icon:FaBullseye,
    content:"To be a trusted healthcare leader delivering accessible and excellent medical services for all."
  },
   {
    id:3,
    Title:"Our Values",
    icon:FaShieldAlt,
    content:"Compassion, Excellence, Integrity, Patient Care, and Innovation guide everything we do."
  },
 ]
  return (
    <>
    <section className='py-4 py-lg-5' style={style} >
    
    <div className="container">
    <div className='text-center'>
    <h1 className='headings'>ABOUT US</h1>
    <div className='hrline'></div>
    </div>
    <div className="row m-3 h-100">
    <div className="col-lg-7 my-auto" id='aboutcontentparent'>
    
    <div className='aboutheading'>
    <h3>ABOUT OUR <br /><span className='spantext'>CARE & COMMITMENT</span></h3>
    <div className="hrline2"></div>
    </div>

    <div id='aboutcont1'>
    <p className='text-muted'>At EliteCare Hospital, we are dedicated to providing exceptional healthcare with compassion and precision. Our team of experienced doctors, nurses, and healthcare professionals work tirelessly to ensure the well-being of every patient. </p>
    <p className='text-muted'>We are committed to delivering high-quality healthcare with compassion, trust, and excellence. Our hospital combines advanced medical technology with experienced doctors and dedicated staff to provide the best possible care for every patient.</p>
    <p className='text-muted'>From diagnosis to recovery, we focus on safety, comfort, and personalized treatment. With modern facilities and a patient-first approach, we strive to make healthcare accessible, reliable, and effective for everyone.</p>
    </div>
    
    </div>
    <div className="col-lg-5 my-auto  mx-auto" id='aboutusimage'>
    
    <Swiper
    modules={[Autoplay, Pagination, Navigation]}
    spaceBetween={0}
    slidesPerView={1}
    loop={true}
    autoplay={{
    delay: 2000,
    disableOnInteraction: false,}}>
    {
        imagearray.map((x,y)=>{
            return(
            <SwiperSlide id='imgparentdoc' className=''>
            <img src={x} alt="" />
            </SwiperSlide>
            )
        })
    }
    </Swiper>

    </div>
    </div>
   
    <div className='text-center mt-4 mt-lg-0'>
    <h1 className='headings mb-0'>OUR CORE FOUNDATION</h1>
    <div className="hrline"></div>
    </div>
    <div className="row mx-auto mt-1 mt-lg-2 justify-content-between g-3" id='foundationrow'>
     {
      foundationarray.map((x,y)=>{
        let Icon=x.icon
        return(

          <div className="col-lg-4 col-12 d-flex justify-content-center" key={x.id}>
          <div className="card" id='foundationcard'>
          <div className="card-body" id='foundationcardbody'>
          <span><Icon/></span>
          <h6>{x.Title}</h6>
          <p className='text-muted'>{x.content}</p>
          </div>
          </div>
          </div>
        )
      })
    }
    </div>
    </div>

    
    </section>
    </>
  )
}

export default Usersabout