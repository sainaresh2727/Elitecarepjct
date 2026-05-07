import React, { useContext } from 'react'
import uploadimage from '../../assets/Images/uploadimage.jpg'
import { IoMdPersonAdd } from "react-icons/io";
import { My_Context } from '../Context/Context';

function Doctormgmt() {
  let {Doctorhandlechange,Doctorsdatas,DoctorImage,doctorimagepreview}=useContext(My_Context)
  return (
    <>
    <div className='doctormgntheader px-3'>
    <h1>Doctor Management</h1>
    <h1>Manage Doctors Here</h1>
   {/* <input type="text" placeholder='Search Doctor Here' className='form-control w-25'/> */}
    <div>
    <button data-bs-toggle='modal' data-bs-target='#adddoctorsmodal' id='adddoctorbtn'>Add Doctor <IoMdPersonAdd style={{fontSize:"16px"}}/></button>
    </div>
   
   </div>


    {/* MODAL FOR DOCTOR DATAS */}
    <div className="modal" tabindex="-1" id='adddoctorsmodal'>
    <div className="modal-dialog modal-lg">
    <div className="modal-content">
    <div className="modal-header">
    <h5  className="modal-title">Add Doctors Here</h5>
    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
    <div className="modal-body">
    <form id='adddocform' onSubmit={(e)=>Doctorsdatas(e)}>
    
    <div className='doctordataparent'>
    <div>
    <label>Enter Doctor Name:</label>
    <input type="text" placeholder='Name' className='form-control inputdoctoradd' name='name' onChange={(e)=>Doctorhandlechange(e)}/>
    </div>
    <div>
    <label>Enter Doctor Age:</label>
    <input type="number" placeholder='Age' className='form-control inputdoctoradd' name='age' onChange={(e)=>Doctorhandlechange(e)} />
    </div>
    </div>

    <div className='doctordataparent'>
    <div>
    <label>Enter Doctor Mail:</label>
    <input type="email" placeholder='Mail' className='form-control inputdoctoradd' name='mailid' onChange={(e)=>Doctorhandlechange(e)}/>
    </div>
    <div>
    <label>Enter Doctor Experience:</label>
    <input type="number" placeholder='Experience' className='form-control inputdoctoradd' name='experience' onChange={(e)=>Doctorhandlechange(e)}/>
    </div>
    </div>

    <div className='doctordataparent'>
    <div>
    <label>Select Doctor Department:</label>
    <select className='form-control inputdoctoradd' name='department' onChange={(e)=>Doctorhandlechange(e)}>
    <option disabled>Select</option>
    <option value="Neurologist">Neurologist</option>
    <option value="Cardiologist">Cardiologist</option>
    <option value="Psychiatrist">Psychiatrist</option>
    <option value="Neurosurgeon">Neurosurgeon</option>
    <option value="Orthopedist">Orthopedist</option>
    <option value="Spine Surgeon">Spine Surgeon</option>
    <option value="Gynecologist">Gynecologist</option>
    <option value="Dermatologist">Dermatologist</option>
    <option value="Pathologist">Pathologist</option>
    <option value="Ophthalmologist">Ophthalmologist</option>
    <option value="ENT Specialist">ENT Specialist</option>
    <option value="Fertility Specialist">Fertility Specialist</option>
    <option value="Pediatric Cardiologist">Pediatric Cardiologist</option>
   </select>
    </div>
    <div>
    <label>Select Doctor Gender:</label>
    <select className='form-control inputdoctoradd' name='gender' onChange={(e)=>Doctorhandlechange(e)}>
    <option disabled>Select</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
    </select>
    </div>
    </div>

    <div className='doctordataparent'>
    <div>
    <label>Enter Doctor Salary:</label>
    <input type="text" placeholder='Salary' className='form-control inputdoctoradd' name='salary' onChange={(e)=>Doctorhandlechange(e)}/>
    </div>
    <div>
    <label>Enter Doctor Dob:</label>
    <input type="date" placeholder='Dob' className='form-control inputdoctoradd' name='dob' onChange={(e)=>Doctorhandlechange(e)}/>
    </div>
    </div>

    <div className='doctordataparent'>
    <div>
    <label>Enter Doctor ID:</label>
    <input type="text" placeholder='Doctorid' className='form-control inputdoctoradd' name='doctorID' onChange={(e)=>Doctorhandlechange(e)} />
    </div>
    <div>
    <label>Enter Department ID:</label>
    <input type="text" placeholder='Department id' className='form-control inputdoctoradd' name='departmentID' onChange={(e)=>Doctorhandlechange(e)}/>
    </div>
    </div>      

    <div className='doctordataparent'>
    <div>
    <label>Enter Doctor Address:</label>
    <textarea  className='form-control inputdoctoradd' placeholder='Address' rows={3} name='address' onChange={(e)=>Doctorhandlechange(e)}></textarea>
    </div>
     <div>
    <label>Enter Doctor Education:</label>
    <textarea  className='form-control inputdoctoradd' placeholder='Education' rows={3} name='education' onChange={(e)=>Doctorhandlechange(e)}></textarea>
    </div>
    </div> 

    <div>
    <label htmlFor="">Choose Profile Image:</label> <br />
    <input type="file" hidden id='doctorimageinput' name='image' onChange={(e)=>DoctorImage(e)} />
    <label htmlFor="doctorimageinput">
    <img src={doctorimagepreview ?doctorimagepreview : uploadimage} style={{height:"80px"}}/>
    </label>
    </div>

    <div className='text-center'>
    <input type="submit" value={"ADD DOCTOR"}  id='docsumitbtn' />
    </div>

    </form>
    </div>
    <div className="modal-footer">
    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
    </div>
    </div>
    </div>
    </div> 
    </>
  )
}

export default Doctormgmt