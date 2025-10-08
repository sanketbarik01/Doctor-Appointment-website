import React from 'react'
import Home from './pages/Home.jsx'
import MyProfile from './pages/MyProfile.jsx'
import About from './pages/About.jsx'
import Doctor from './pages/Doctor.jsx'
import Login from './pages/Login.jsx'
import Contact from './pages/Contact.jsx'
import MyAppointments from './pages/MyAppointments.jsx'
import Appointment from './pages/Appointment.jsx'
import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <NavBar />
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/home' element = {<Home />} />
            <Route path='/doctor' element = {<Doctor />} /> 
            <Route path='/doctor/:speciality' element = {<Doctor />} /> 
            <Route path='/login' element = {<Login />} /> 
            <Route path='/about' element = {<About />} /> 
            <Route path='/contact' element = {<Contact />} /> 
            <Route path='/my-profile' element = {<MyProfile />} /> 
            <Route path='/my-appointments' element = {<MyAppointments />} /> 
            <Route path='/appointment/:docId' element = {<Appointment />} /> 
        </Routes>
      <footer/>
    </div>
  )
}
export default App

