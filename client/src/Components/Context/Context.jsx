import React, { createContext, useState } from 'react'
import Axios from 'axios'

export let My_Context=createContext()
function Context({children}) {
  
  let [category,setcategory]=useState("All Doctors")
  let Url="http://localhost:5000"

  // DOCTORS PERSONAL DATAS 
  let [doctorsdata,setdoctorsdata]=useState({
    name:"",
    age:"",
    department:"",
    salary:"",
    experience:"",
    gender:"",
    dob:"",
    mailid:"",
    address:"",
    doctorID:"",
    departmentID:"",
    education:"",
    image:""
  })

  function Doctorhandlechange(e){
    let {name,value}=e.target
    setdoctorsdata({...doctorsdata,[name]:value})
  }

  let [doctorimagepreview,setdoctorimagepreview]=useState("")
  function DoctorImage(e){
    setdoctorsdata({...doctorsdata,image:e.target.files[0]})
    let File=e.target.files[0]
    if(File){
      setdoctorimagepreview(URL.createObjectURL(File))
    }
    
  }
  
  async function Doctorsdatas(e) {
    e.preventDefault()
    try{
      let datas=new FormData()
      datas.append("name",doctorsdata.name)
      datas.append("age",doctorsdata.age)
      datas.append("department",doctorsdata.department)
      datas.append("salary",doctorsdata.salary)
      datas.append("experience",doctorsdata.experience)
      datas.append("gender",doctorsdata.gender)
      datas.append("mailid",doctorsdata.mailid)
      datas.append("address",doctorsdata.address)
      datas.append("doctorID",doctorsdata.doctorID)
      datas.append("departmentID",doctorsdata.departmentID)
      datas.append("education",doctorsdata.education)
      datas.append("image",doctorsdata.image)
      
      let Res=await Axios.post(`${Url}/doctor/add`,datas)
      alert(Res.data.message)
      setdoctorsdata("")
    }
    catch(err){
      alert(err.response?.data?.message||err.message)
    }
  }

  return (
   
   <>
   <My_Context.Provider value={{category,setcategory,Doctorhandlechange,Doctorsdatas,DoctorImage,doctorimagepreview}}>
   {children}
   </My_Context.Provider>
   </>
  )
}

export default Context