import React, { useState } from 'react'

const MyProfile = () => {

  const [userData , setUserData] = useState({
    name:"Sanket Barik",
    image: assets.profile_pic,
    email: "sankebarik01@gmail.com",
    phone: "+91 999999999",
    address:{
      lin1:"sec 8",
      lin2:"rourkela"
    },
    gender:"Male",
    dob:'2000-10-09'
  })

  const [isEdit,setisEdit] = useState(false)

  return (
    <div className='max-w-lg flex flex-col gap-2 text-sm'>
      <img className='w-36 rounded' src={userData.image} alt="" />
      {
        isEdit ? <input className='bg-gray-50 text-3xl font-medium max-w-60 mt-4' type="text" value={userData.name} onChange={()=>{
          setUserData(prev=>({...prev,name:e.target.value}))
        }}/>: <p className='font-medium text-3xl text-neutral-800 mt-4'>{userData.name}</p>
      }
      <hr className='bg-zinc-400 h-[1px] border-none' />
      <div>
        <p className='text-neutral-500 underline mt-3'>Contact info</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Email Id: </p>
          <p className='text-blue-500'>{userData.email}</p>
          <p className='font-medium'>phone:</p>
          <p>{
        isEdit ? <input className='bg-gray-100 max-w-52' type="text" value={userData.phone} onChange={()=>{
          setUserData(prev=>({...prev,phone:e.target.value}))
        }}/>: <p className='text-blue-400'>{userData.phone}</p>
      }</p>
      <p className='font-medium'>Address:</p>
      {
        isEdit 
        ? <p>
          <input className='bg-gray-50' onChange={(e)=>{
            setUserData(prev=>({...prev,address:{...prev.address, lin1:e.target.value}}))
          }}
          value={userData.address.lin1} 
          type="text" /> 
          <br />
          <input className='bg-gray-50' onChange={(e)=>{
            setUserData(prev=>({...prev,address:{...prev.address, lin2:e.target.value}}))
          }}
          value={userData.address.lin2} type="text" />
        </p> : <p className='text-gray-500'>
          {userData.address.lin1}
          <br />
          {userData.address.lin2}
        </p>
      }
        </div>
      </div>
      <div>
        <p className='font-medium text-3xl text-neutral-800 mt-4'>
          BASIC INFORMATION
        </p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p>
            Gender:
          </p>
          {
            isEdit ? 
            <select onChange={(e)=>setUserData(prev=>({...prev,gender:e.target.value}))} value={userData.gender}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              </select >
            : <p>{userData.gender}</p>
      }
      <p>Birthday:</p>
      {
        isEdit 
        ? <input type="date" onChange={(e)=>setUserData(prev=>({...prev,dob:e.target.value}))} value={userData.dob}/>
        : <p>{userData.dob}</p>
      }
        </div>
      </div>

      <div>
        {isEdit ? <button onClick={()=>setisEdit(false)}>Save information</button>
        : <button onClick={()=>setisEdit(false)} >Edit</button>
        }
      </div>
    </div>
  )
}

export default MyProfile