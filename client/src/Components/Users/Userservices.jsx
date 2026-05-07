import React from 'react'
import { FaStethoscope } from "react-icons/fa";
import { FaAmbulance } from "react-icons/fa";
import { FaHospitalUser } from "react-icons/fa6";
import { PiBaby } from "react-icons/pi";
import { LuBone } from "react-icons/lu";
import { FaXRay } from "react-icons/fa6";
import { FaTooth } from "react-icons/fa";

function Userservices() {
  let ServicesArray=[
    {
        id:1,
        Title:"General Consultation",
        Content:"Expert doctors providing accurate diagnosis and personalized treatment plans.",
        icon:FaStethoscope
    },
    {
        id:2,
        Title:"Emergency Care (24/7)",
        Content:"Immediate Medical attention with fully equipped emergency facilities available round the clock.",
        icon:FaAmbulance 
    },
     {
        id:3,
        Title:"Inpatient & Outpatient Care",
        Content:"Comprehensive care for both admitted patients and regular consultations.",
        icon:FaHospitalUser
    },
    {
        id:4,
        Title:"Vaccination & Immun",
        Content:"Safe and effective vaccination services for all age groups.",
        icon:FaStethoscope
    },
    {
        id:5,
        Title:"Orthopedic Care",
        Content:"Safe and effective vaccination services for all age groups.",
        icon:LuBone
    },
    {
        id:6,
        Title:"Cardiac Care",
        Content:"Treatment for bone, joint, and muscle-related conditions with expert care.",
        icon:PiBaby
    },
    {
        id:7,
        Title:"Radiology",
        Content:"High-quality imaging services including X-ray, CT, and MRI for precise diagnosis",
        icon:FaXRay
    },
    {
        id:8,
        Title:"Dental Care",
        Content:"Dental Care – Professional treatment for teeth, gums, and overall oral hygiene with advanced dental solutions",
        icon:FaTooth
    },
  ]
  return (
    <>
    <section className='container-fluid py-5'>
    
    <div className="container">
    <div className='text-center'>
    <h1 className='headings'>OUR MEDICAL SERVICES</h1>
    <div className="hrline"></div>
    <p className='mt-2 text-muted mb-0' style={{fontSize:"smaller"}}>We Provide a Wide Range of Medical Services Designed to Meet the Needs of Every Patient with Quality Care and Advanced Technology.</p>
    </div>
    <div className="row mx-auto mt-2 g-4" id='servicesrow'>
    {
        ServicesArray.map((x,y)=>{
            let Icon=x.icon 
            return(
            <>
            <div className="col-lg-3 col-12">
            <div className="card h-100" id='servicescard'>
            <div className="card-body" id='servicescardbody'>
            <div className='iconservicesparent'>
            <Icon className='iconservices'/>
            </div>
            <h6 className='text-center mb-0 mt-2' style={{whiteSpace:"nowrap"}}>{x.Title}</h6>
            <p className='text-muted'>{x.Content}</p>
            </div>
            </div>
            </div>
            </>
            )
        })
    }
    </div>
    </div>
    
    </section>
    </>
  )
}

export default Userservices