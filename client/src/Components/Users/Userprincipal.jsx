import React from 'react'
import bgimage from '../../assets/Images/doctorbg1.jpg'
import { FaUserInjured } from "react-icons/fa";
import { FaHandshake } from "react-icons/fa"
import { FaComments } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaBalanceScale } from "react-icons/fa";

let style={
     background:`linear-gradient(rgba(177, 175, 175, 0.4), rgba(243, 239, 239, 0.4)),,url(${bgimage})`,
     backgroundPosition:"center",
     minHeight:"80vh",
     backgroundRepeat:"no-repeat",
     backgroundSize:"cover",
}
let priciplearray=[
  {
    id:1,
    Title:"Patient Centered Care",
    Content:"We prioritize each patient’s needs, values, and preferences, ensuring they are actively involved in decision-making about their health.",
    icon:FaUserInjured
  },
   {
    id:2,
    Title:"Respect & Dignity",
    Content:"Every patient is treated with respect, compassion, and dignity, regardless of background or condition.",
    icon:FaHandshake
  },
  {
    id:3,
    Title:"Safety & Quality Care",
    Content:"Every patient is treated with respect, compassion, and dignity, regardless of background or condition.",
    icon:FaShieldAlt
    },
     {
    id:4,
    Title:"Effective Communication",
    Content:"Clear, honest, and timely communication helps patients understand their condition and treatment options better.",
    icon:FaComments
    },
     {
    id:5,
    Title:"Privacy & Confidentiality",
    Content:"We protect patient information and ensure complete confidentiality in all aspects of care.",
    icon:FaLock
    },
     {
    id:6,
    Title:"Equality & Non-Discrimination",
    Content:"We provide fair and equal care to all patients, respecting diversity and individual beliefs.",
    icon:FaBalanceScale
    },
]
function Userprincipal() {
  return (
    <>
    <section  className='py-5' style={style}>
    <div className="container">
    <div className='text-center'>
    <h1 className='headings mb-0'>OUR PRINCIPLES OF CARE</h1>
    <div className="hrline"></div>
    </div>
    <div className='row mt-2 g-4'>
    {
      priciplearray.map((x,y)=>{
        let Icon=x.icon
        return(
          <div className="col-lg-3 col-12 col-md-6">
          <div className="card h-100 px-0" id='principlecard'>
          <div className="card-body text-center" id='princpilecardbody'>
          <div className='principleiconparent'>
          <span className='mb-0'><Icon className='principleicon'/></span>
          </div>
         <h6 className=''>{x.Title}</h6>
          <p className='text-muted'>{x.Content}</p>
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

export default Userprincipal