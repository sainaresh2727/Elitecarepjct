import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { FaUserDoctor } from "react-icons/fa6";
import { MdHealthAndSafety } from "react-icons/md";
import { FaHeartCirclePlus } from "react-icons/fa6";
import { PiBrainBold } from "react-icons/pi";
import { GiBrain } from "react-icons/gi";
import { GiBrainDump } from "react-icons/gi";
import { FaBone } from "react-icons/fa";
import { GiBackPain } from "react-icons/gi";
import { IoSearchOutline } from "react-icons/io5";
import { FaFemale } from "react-icons/fa";
import { BiHealth } from "react-icons/bi";
import { FaMicroscope } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { FaEarListen } from "react-icons/fa6";
import { PiBabyBold } from "react-icons/pi";
import { FaHeartbeat } from "react-icons/fa";
import { MdOutlineReviews } from "react-icons/md";
import bgimage from '../../assets/Images/doctorbg1.jpg'


function UserFindDocter() {

  let bgimagestyle={
    background:`linear-gradient(rgba(177, 175, 175, 0.4), rgba(243, 239, 239, 0.4)),url(${bgimage})`,
    backgroundPosition:"center",
    minHeight:"100vh",
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    marginTop:"-150px"
  }
  return (
   <>
   <section className='container-fluid py-5'  id='bgimagefingcf' style={bgimagestyle}>
   <div className="container" id='finddoctorcontainer'>
   
   <div className='text-center'>
   <h1 className='headings'>FIND DEPARTMENTS AND DOCTORS HERE</h1> 
   <div className='hrline'></div>
   </div>   
   
   
   <div id='finddoctorlist' className='mt-3'>
   
   <div className='hexagon'>
   <span><FaUserDoctor /></span>
   <h6>All Experts</h6>
   <p>Find Experts Across All Departments</p>
   </div>
  
   <div className='hexagon'>
   <span><MdHealthAndSafety /></span>
   <h6>General Care</h6>
   <p>Basic Medical Checkups. Routine Health Supports</p>
   </div>
   
   <div className='hexagon'>
   <span><FaHeartCirclePlus  /></span>
   <h6>Cardiologist</h6>
   <p>Expert Care for Heart Health</p>
   </div>

  <div className='hexagon'>
  <span><PiBrainBold   /></span>
  <h6>Neurologist</h6>
  <p>Expert Care for brain and Nerves</p>
  </div>

  <div className='hexagon'>
  <span><GiBrain/></span>
  <h6>Psychiatrist</h6>
  <p>Expert Care for brain and Nerves</p>
  </div>

  <div className='hexagon'>
  <span><GiBrainDump /></span>
  <h6>Neurosurgeon</h6>
  <p>Specialist in Mental Health and Emotional Well-being</p>
  </div>

  <div className='hexagon'>
  <span><FaBone  /></span>
  <h6>Orthopedist</h6>
  <p>Specialist in Bone and Joint Care</p>
  </div>

  <div className='hexagon'>
  <span><GiBackPain/></span>
  <h6>Spine Surgeon</h6>
  <p>Specialist in Spine and Back Surgery</p>
  </div>

  <div className='hexagon'>
  <span><FaFemale /></span>
  <h6>Gynecologist</h6>
  <p>Expert Care for Women's Health</p>
  </div>

  <div className='hexagon'>
  <span><BiHealth/></span>
  <h6>Dermatologist</h6>
  <p>Specialist in Skin, Hair, and Nail Care</p>
  </div>
  
  <div className='hexagon'>
  <span><FaMicroscope /></span>
  <h6>Pathologist</h6>
  <p>Specialist in Disease Diagnosis through Lab Tests</p>
  </div>

  <div className='hexagon'>
  <span><FaEye/></span>
  <h6>Ophthalmologist</h6>
  <p>Specialist in eye care and vision health</p>
  </div>

  <div className='hexagon'>
  <span><FaEarListen /></span>
  <h6>ENT Specialist</h6>
  <p>Ear, nose, and throat specialist</p>
  </div>

  <div className='hexagon'>
  <span><PiBabyBold  /></span>
  <h6>Fertility Specialist</h6>
  <p>Specialist in fertility and reproductive health</p>
  </div>

   <div className='hexagon'>
  <span><FaHeartbeat   /></span>
 <h6 className='text-center'>Pediatric Cardiologist</h6>
  <p>Specialist in Heart Care for Children</p>
  </div>


  </div>
  </div>
   </section>

   <section className='container-fluid py-2 px-0 py-lg-5'>
   <div className="container" id=''>
   <div id='findypudocheadingsec2'> 
   <h1>OUR TOP MOST DOCTOR'S</h1>
   <div className='view'>
   <h1 className='viewlink'>VIEW ALL SPEACILIST</h1>
   <MdOutlineReviews  style={{margin:"auto 0px",fontSize:"18px"}}/>
   </div>
   </div>
   </div>
   </section>
   
   </>
  )
}

export default UserFindDocter