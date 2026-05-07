import React from 'react'
import Img1 from '../../assets/Images/Operationroomimg.jpg'
import Img2 from '../../assets/Images/Icuimg.jpg'
import Img3 from '../../assets/Images/Labimg.jpg'
import Img4 from '../../assets/Images/pharmacyimg.jpg'
import Img5 from '../../assets/Images/Ambulanceimg.jpg'
import Img6 from '../../assets/Images/Foodcortimg.jpg'

function UserFacilities() {
  let facilitiesarray=[
    {
        id:1,
        img:Img2,
        content:"Our ICU is Equipped with Advanced Life-Support Systems and 24×7 Monitoring to Provide Critical Care for Seriously ill Patients in a Safe and Sterile Environment.",
        Title:"Advanced ICU"
    },
    {
        id:2,
        img:Img1,
        content:"Our Operation Theatre is Equipped with Modern Technology and Maintained in a Highly Sterile Environment to Ensure Safe and Successful Surgeries.",
        Title:"Operation Theatar"
    },
    {
        id:3,
        img:Img3,
        content:"Our laboratory is equipped with advanced technology to provide accurate and timely diagnostic results in a clean and well-maintained environment",
        Title:"Modern Labs"
    },
    {
        id:4,
        img:Img4,
        content:"Our 24/7 pharmacy provides safe and reliable medicines with expert pharmacist support. Fast service, accurate prescriptions, and complete care for every patient.",
        Title:"Pharmacy"
    },
    {
        id:5,
        img:Img5,
        content:"Our 24/7 ambulance service ensures quick and reliable emergency transportation with well-equipped vehicles and trained medical staff.",
        Title:"Ambulance Service"
    },
    {
        id:6,
        img:Img6,
        content:"Our hospital food court offers clean, hygienic, and nutritious meals for patients, visitors, and staff. With a variety of healthy and tasty options.",
        Title:"Healthy Food Cort"
    },
  ]
  return (
    <>
    <section className='container-fluid py-5'>
    <div className="container">
    <div className='text-center'>
    <h6 className='headings'>OUR HOSPITAL FACILITIES</h6>
    <div className="hrline"></div>
    </div>
    <div className="row mx-auto mt-2 gy-4">
    {
        facilitiesarray.map((x,y)=>{
            return(
            <div className="col-lg-4 col-12">
            <div className="card" id='facilitiescard'>
            <img src={x.img}/>
            <div className="overlay"></div>
            <p className='facilitiescontent'>{x.content}</p>
            <p className='facilitytitle'>{x.Title}</p>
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

export default UserFacilities