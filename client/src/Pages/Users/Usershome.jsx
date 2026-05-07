import React from 'react'
import UserNavbar from '../../Components/Users/UserNavbar'
import Userbg from '../../Components/Users/Userbg'
import UserFindDocter from '../../Components/Users/UserFindDocter'
import UserPackages from '../../Components/Users/UserPackages'
import UserFacilities from '../../Components/Users/UserFacilities'
import Usersabout from '../../Components/Users/Usersabout'
import Footer from '../../Components/Users/Footer'
import Userservices from '../../Components/Users/Userservices'
import Userprincipal from '../../Components/Users/Userprincipal'
import Userreview from '../../Components/Users/Userreview'


function Usershome() {
  return (
    <>
    <UserNavbar/>
    <Userbg/>
    <UserFindDocter/>
    <Usersabout/>
    <Userservices/>
    <Userprincipal/>
    <UserFacilities/>
    <UserPackages/>
    <Userreview/>
    <Footer/>
    </>
  )
}

export default Usershome