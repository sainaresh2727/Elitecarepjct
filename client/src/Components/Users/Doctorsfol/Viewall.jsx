import React, { useContext, useState } from 'react'
import UserNavbar from '../UserNavbar'
import { FaUsers } from "react-icons/fa";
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
import { My_Context } from '../../Context/Context';

function Viewall() {
  let {category,setcategory}=useContext(My_Context)
  function CategoryFilter(){
    switch(category){
        case "All Doctors":
        return <h1>ALL DOCTORS</h1>
    }
  }
  return (
    <>
    <UserNavbar/>
    <section className='container-fluid p-2 px-4'>
    <div className="row  row1doc">
    <div className="col-lg-3 p-3" id='categoryleft'>
    
    <div className='text-center'>
    <h1 style={{fontSize:"16px",margin:"auto 0px",whiteSpace:"nowrap"}}>FIND BY SPEACIALITY</h1>
    </div>

    <div className='categorydoctorsparent mt-3'>
    
    <div className={category==="All Doctors" ? "menulistdoctorsactive" :  "menulistdoctors" } onClick={()=>setcategory("All Doctors")}>
    <FaUsers className='doctorsicons'/>
    <p>All Doctors</p>
    </div>

    <div className={category==="Neurologist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <PiBrainBold className='doctorsicons'/>
    <p>Neurologist</p>
    </div>

    <div className={category==="Cardiologist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <FaHeartCirclePlus className='doctorsicons'/>
    <p>Cardiologist</p>
    </div>

    <div className={category==="Psychiatrist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <GiBrain className='doctorsicons'/>
    <p>Psychiatrist</p>
    </div>

    <div className={category==="Neurosurgeon" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <GiBrainDump className='doctorsicons'/>
    <p>Neurosurgeon</p>
    </div>

    <div className={category==="Orthopedist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <FaBone className='doctorsicons'/>
    <p>Orthopedist</p>
    </div>

    <div className={category==="Spine Surgeon" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <GiBackPain className='doctorsicons'/>
    <p>Spine Surgeon</p>
    </div>

    <div className={category==="Gynecologist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <FaFemale className='doctorsicons'/>
    <p>Gynecologist</p>
    </div>

    <div className={category==="Dermatologist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <BiHealth className='doctorsicons'/>
    <p>Dermatologist</p>
    </div>

    <div className={category==="Pathologist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <FaMicroscope className='doctorsicons'/>
    <p>Pathologist</p>
    </div>

    <div className={category==="Ophthalmologist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <FaEye className='doctorsicons'/>
    <p>Ophthalmologist</p>
    </div>

    <div className={category==="ENT Specialist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <FaEarListen className='doctorsicons'/>
    <p>ENT Specialist</p>
    </div>

    <div className={category==="Fertility Specialist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <PiBabyBold className='doctorsicons'/>
    <p>Fertility Specialist</p>
    </div>

    <div className={category==="Pediatric Cardiologist" ? "menulistdoctorsactive" :  "menulistdoctors" }>
    <FaHeartbeat className='doctorsicons'/>
    <p>Pediatric Cardiologist</p>
    </div>
    
    </div>

    </div>
    <div className="col-lg-9">
    <div className="rowdoc">
    <div id='finddoctor'>
    <h1>FIND YOUR SPEACIALIST HERE</h1>
    <input type="text" className='form-control' placeholder='Search Your Doctor...' />
    </div>
    </div>
    <div className="">
    {CategoryFilter()}
    </div>
    </div>
    </div>
    </section>
    </>
  )
}

export default Viewall