import React from 'react'
import { IoMdArrowDroprightCircle } from "react-icons/io"
import bgimage from '../../assets/Images/image.png'

function UserPackages() {
  let bgstyle={
     background:`linear-gradient(rgba(177, 175, 175, 0.4), rgba(243, 239, 239, 0.4)),url(${bgimage})`,
        backgroundPosition:"center",
        minHeight:"80vh",
        backgroundRepeat:"no-repeat",
        backgroundSize:"cover",
        display:"flex",
        justifyContent:"center"
  }
  let Packages=[
    {
        id:1,
        name:"BASIC HEALTH PACKAGES",
        cost:"$5,000",
        content:"Essiential Checkup for Routine Health Monitoring.",
        feature:["General Physician Consultation","Blood Test (CBI,Sugar)","Blood Pressure & BMI Check","Basic Health Screening"]
    },
     {
        id:2,
        name:"PREMIUM HEALTH PACKAGES",
        cost:"$15,000",
        content:"Advanced Screening for Better Health Insights.",
        feature:["Everything in Basic Package","Liver and Kidney Function Tests","Lipid Profile (Cholostrol)","Thyroid Test,ECG Test, Specialist Consultation"]
    },
     {
        id:3,
        name:"EXECUTIVE HEALTH PACKAGES",
        cost:"$25,000",
        content:"Complete Full-body Evaluation for Total Wellness.",
        feature:["Full Body Checkup (Blood & Urine)","Diabetes Screening","Vitamin Deficiency Tests","Personalized Doctor Consultation","Scan (X-ray / Ultrasound)","Diet & Lifestyle Guidance"]
    }
  ]
  return (
    <>
    <section className='container-fluid py-5' style={bgstyle}>
    <div className="container">

    <div className='text-center'>
    <h1 className='headings'>HEALTH CHECKUP PACKAGES</h1>
    <div className='hrline'></div>
    </div>

    <div className="row mt-2 mt-lg-4 justify-content-between">
    {
        Packages.map((x,y)=>{
        return(
        <div className="col-lg-4 col-12 mt-5 mt-lg-0 d-flex justify-content-center" key={x.id}>
        <div className="card h-100" id='packagecard'>
        <div className="card-header text-center packagename">
        <h6 className=''>{x.name}</h6>
        </div>
        <div className="card-body text-center" id='packagecardbody'>
        <h6>{x.content}</h6>
        <p>{x.cost}</p>
        <div id='features'>
        {
            x.feature.map((x,y)=>{
            return(
            <p><IoMdArrowDroprightCircle className='arrowpackages' /> {x}</p>
                )
            })
        }
        </div>
        <button id='booknowpackages'>BOOK NOW</button>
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

export default UserPackages