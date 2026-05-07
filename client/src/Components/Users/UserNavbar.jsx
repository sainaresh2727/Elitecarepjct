import React from 'react'
import BrandImg from '../../assets/Images/Brandimage.png'
import {Link} from 'react-router-dom'
import { FaCalendarCheck } from "react-icons/fa";
import { RiLoginCircleFill } from "react-icons/ri";
import { FaBars } from "react-icons/fa6";

function UserNavbar() {
  return (
    <>

    <section className='container-fluid p-2' id='emergencycf'>
    <div className="container" id='emergencycontainer'>
    <div id='emergencymarquee'>
    <div class="marquee-content">
    <p>24×7 EMERGENCY CARE ARE ALWAYS AVAILABLE - CALL NOW 6380205098.</p>
    <p>YOUR HEALTH, OUR PRIORITY – 24×7 SUPPORT. EVERY SECOND MATTERS - IMMEDIATE EMERGENCY CARE AVAILABLE. 24×7 AMBULANCE & EMERGENCY SUPPORT REACH US ANY TIME - CALL NOW 6380205098</p>
  </div>
  </div>
    </div>
    </section>

    {/* ONLY VISIBLE FOR LARGE SCREENS */}
    <section className='navbargp p-3 d-none d-lg-block'>
    <div className='px-3 py-0' id='usernavbarcf'>

    <div id='brandimgparent' className=''>
    <img src={BrandImg} />
    </div>

   
    <ul id='navlinksparent'>
    <Link className='navlinks'>Home</Link>
    <Link className='navlinks'>About Us</Link>
    <Link className='navlinks'>Departments</Link>
    <Link className='navlinks'>Doctors</Link>
    <Link className='navlinks'>Speacialities</Link>
    <Link className='navlinks'>Services</Link>
    <Link className='navlinks'>Health Packages</Link>
    <Link className='navlinks'>Contact</Link>
    </ul>
   

    <div className='d-flex align-items-center gap-2'>
    <button id='registerbtn'>Book Appoinment <FaCalendarCheck/></button>
    <button id='loginiduser'><RiLoginCircleFill /> Login Here</button>
    </div>

    </div>
    </section>

    {/* ONLY VISBILE FOR SMALL SCREENS */}
    <div className='d-flex d-lg-none px-3 py-2' id='smnavbarparent'>
    
    <div id='brandimgsmparent'>
    <img src={BrandImg}  className='my-auto'/>
    </div>

    <div>
    <FaBars id='baricon'  data-bs-toggle='offcanvas' data-bs-target='#offcanvasnavbar'/>
    </div>

    </div>


    {/* OFFCANVAS FOR LINKS */}
    <div class="offcanvas offcanvas-start" tabindex="-1" id="offcanvasnavbar">
    <div class="offcanvas-header">
    <h1></h1>
    <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
   </div>
  <div class="offcanvas-body d-flex flex-column gap-3">
  <div className='smnavlinksparent'>
    <Link className='navlinkssm'>Home</Link>
    <Link className='navlinkssm'>About Us</Link>
    <Link className='navlinkssm'>Departments</Link>
    <Link className='navlinkssm'>Doctors</Link>
    <Link className='navlinkssm'>Speacialities</Link>
    <Link className='navlinkssm'>Services</Link>
    <Link className='navlinkssm'>Health Packages</Link>
    <Link className='navlinkssm'>Contact</Link>
  </div>
  <div className='d-flex flex-column gap-3'>
  <button id='appoinmentbtnsm'>Book Appoinment <FaCalendarCheck/></button>
  <button id='loginbtnsm'><RiLoginCircleFill />Login</button>
  </div>
  </div>
  </div>
    </>
  )
}

export default UserNavbar