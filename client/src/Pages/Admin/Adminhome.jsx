import React from 'react'
import AdminNavbar from '../../Components/Admin/AdminNavbar'
import { Outlet } from 'react-router-dom'
import Adminsidebar from '../../Components/Admin/Adminsidebar'

function Adminhome() {
  return (
    <>
    <section className='container-fluid'>
    <div className="row">
    <div className="col-lg-2 p-0">
    <Adminsidebar/>
    </div>
    <div className="col-lg-10 p-0">
    <AdminNavbar/>
    <Outlet/>
    </div>
    </div>
    </section>
    </>
  )
}

export default Adminhome