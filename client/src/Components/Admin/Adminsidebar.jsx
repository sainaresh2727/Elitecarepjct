import React from 'react'
import Brandimg from '../../assets/Images/Brandimage.png'
import { MdDashboard } from "react-icons/md";
import { FaUserDoctor } from "react-icons/fa6";
import { FaUserInjured } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { MdLocalPharmacy } from "react-icons/md";
import { FcDepartment } from "react-icons/fc";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineEventNote } from "react-icons/md";
import { FcLeave } from "react-icons/fc";

function Adminsidebar() {
  return (
    <>
    <div className='p-2' id='sidebaradminparent'>
    
    <div id='brandimgadmin'>
    <img src={Brandimg} alt="" />
    </div>

    <div id='adminmenulistparent'>
    
    <NavLink className='menuitemsadmin'>
    <MdDashboard  className='iconadminmenu'/>
    <h6 className=''>Dashboard</h6>
    </NavLink>

    <NavLink className='menuitemsadmin' to={'/adminhome/doctormgmnt'}>
    <FaUserDoctor  className='iconadminmenu'/>
    <h6 className=''>Doctor Management</h6>
    </NavLink>

    <NavLink className='menuitemsadmin'>
    <FaUserInjured  className='iconadminmenu'/>
    <h6 className=''>Patient Management</h6>
    </NavLink>

    <NavLink className='menuitemsadmin'>
    <FaUsers  className='iconadminmenu'/>
    <h6 className=''>User Management</h6>
    </NavLink>

    <NavLink className='menuitemsadmin'>
    <FcDepartment  className='iconadminmenu'/>
    <h6 className=''>Departments</h6>
    </NavLink>

     <NavLink className='menuitemsadmin'>
    <FcLeave  className='iconadminmenu'/>
    <h6 className=''>Leave Requests</h6>
    </NavLink>

    <NavLink className='menuitemsadmin'>
    <MdLocalPharmacy  className='iconadminmenu'/>
    <h6 className=''>Pharmacy</h6>
    </NavLink>

    <NavLink className='menuitemsadmin'>
    <MdOutlineEventNote  className='iconadminmenu'/>
    <h6 className=''>Appoinments</h6>
    </NavLink>

    <NavLink className='menuitemsadmin'>
    <IoSettingsOutline  className='iconadminmenu'/>
    <h6 className=''>Settings</h6>
    </NavLink>

    </div>

    </div>
    </>
  )
}

export default Adminsidebar