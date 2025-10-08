import React, { useState } from 'react'
import { assets } from '../Assets/assets.js'
import { NavLink, useNavigate } from "react-router-dom";
const NavBar = () => {
    const navigate = useNavigate()
    const [showMenu , setshowMenu] = useState(false)
    const [Token , setToken] = useState(true)

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-grey'>
        <img onClick={()=>{
            navigate('/')
        }} className= 'w-44 cursor-pointer'src={assets.logo} alt="" />
        <ul className='hidden md:flex items-start gap-5 font-medium'>
            <NavLink to='/'>
                <li className='py-1 '>Home</li>
                <hr className='border-none outline-node h-0.5 bg-color-primary w-3/5 m-auto hidden' />
            </NavLink>
            <NavLink to='/doctor'>
                <li className='py-1 '>All Doctors</li>
                <hr className='border-none outline-node h-0.5 bg-primary w-3/5 m-auto hidden' />
            </NavLink>
            <NavLink to='/about'>
                <li className='py-1 '>About</li>
                <hr className='border-none outline-node h-0.5 bg-primary w-3/5 m-auto hidden'/>
            </NavLink>
            <NavLink to = '/contact'>
                <li className='py-1 '>Contact</li>
                <hr className='border-none outline-node h-0.5 bg-primary w-3/5 m-auto hidden'/>
            </NavLink>
            
        </ul>
        <div className='flex items-center gap-4'>
            {
                Token
                ? <div className='flex item-center gap-2 cursor-pointer group relative'>
                    <img src={assets.profile_pic} className='w-8 rounded-full' alt="" />
                    <img src={assets.dropdown_icon} className= ' w-2.5' alt="" />
                    <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                        <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                            <p onClick={()=>{
                                navigate('my-profile')
                            }} className='hover text-black cursor-pointer'>My profile</p>
                            <p onClick={()=>{
                                navigate('my-appointment')
                            }} className='hover text-black cursor-pointer'>My appointments</p>
                            <p onClick={()=>{
                                setToken(false)
                            }} className='hover text-black cursor-pointer'>Logout</p>
                        </div>
                    </div>
                </div>
                :<button className='bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block' onClick={() => navigate('/login')}> 
                Create account
            </button>
            }
            
        </div>
    </div>
  )
}

export default NavBar