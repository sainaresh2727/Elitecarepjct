import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Usershome from './Pages/Users/Usershome'
import Viewall from './Components/Users/Doctorsfol/Viewall'
import Context from './Components/Context/Context'
import Adminhome from './Pages/Admin/Adminhome'
import Doctormgmt from './Components/Admin/Doctormgmt'


function App() {
  return (
    <>
    <BrowserRouter>
    <Context>
    <Routes>
    
    {/* USERS ROUTE */}
    <Route path='/' element={<Usershome/>}/>
    <Route path='/categorydoctors' element={<Viewall/>}/>

    {/* ADMIN ROUTES */}
    <Route path='/adminhome' element={<Adminhome/>}>
    <Route path='doctormgmnt' element={<Doctormgmt/>}/>
    </Route>

    </Routes>
    </Context>
    </BrowserRouter>
    </>
  )
}

export default App