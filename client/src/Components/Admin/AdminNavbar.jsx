import React from 'react'
import { CiMail } from "react-icons/ci";
import { FaBell } from "react-icons/fa";

function AdminNavbar() {
  return (
    <>
    <div id='adminnavbarparent' className='w-100'>
    
    <div id='welcometext'>
    <h1>WELCOME ADMIN!</h1>
    </div>

    <div id='searchadmin'>
    <input type="text" className='form-control' placeholder='Search Patient and Doctors Here....'/>
    </div>

    <div className='adminnavicons'>
    <div className='iconsnavparent'>
    <CiMail className='iconsnav' />
    </div>
    <div className='iconsnavparent'>
    <FaBell className='iconsnav' />
    </div>
    </div>

    <div>
    
    </div>

    </div>
    </>
  )
}

export default AdminNavbar