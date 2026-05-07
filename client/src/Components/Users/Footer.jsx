import React from 'react'
import { FaRegCopyright } from "react-icons/fa";
function Footer() {
  return (
    <>
    <section className='container-fluid p-3' style={{background:"#1f1f1f"}}>
    <div className="container" id='footercontainer'>
    <p className='text-muted'><FaRegCopyright/> Designed and Developed by Sainareshkumar S, Qads.</p>
    </div>
    </section>
    </>
  )
}

export default Footer