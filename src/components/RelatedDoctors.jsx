import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = (speciality,docId) => {


    const {doctors} = useContext(AppContext)
    const navigate = useNavigate()
    const [relDoc,setrelDoc] = useState([])

    useEffect(()=>{
        if(RelatedDoctors.length > 0 && speciality){
            const doctorsData = doctors.filter((doc)=>doc.speciality === speciality && doc._id !== docId)
            setrelDoc(doctorsData)
        }
    },[RelatedDoctors,speciality,docId])

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
        <h1 className='text-3x1 font-medium'>Top Doctors to Book</h1>
        <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list</p>
        <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
        {relDoc.slice(0,5).map((item,index)=>(
        <div onClick={()=>{navigate(`/appointment/${item._id}`);scrollTo(0,0)}} className='border'>
        <img className='bg-blue-50'src={item. image} alt="" />
        <div className='p-4'>
        <div className='flex items-center gap-2 text-sm text-center'>
            <p className='w-2.h-2 bg-green-500 rounded-full'></p><p>Available</p>
        </div>
        <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
        <p className='text-gray-600 text-sm'>{item. speciality}</p>

        </div>
    </div>
        ))}
    </div>
    <button onClick={()=>{ navigate('/doctors'); scrollTo(0,0) }} className='bg-blue-500'></button>
</div>

  )
}

export default RelatedDoctors