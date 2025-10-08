import React from 'react'
import { assets } from '../Assets/assets'

const footer = () => {
  return (
    <div className='md:mx-10'>
        {/* left section */}
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            <img className='mb-5 w-40' src={assets.logo} alt="" />
            <p className='w-full md:w-2/3 text-gray-600 leading-6 '>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab animi itaque assumenda optio consequuntur officiis cum placeat voluptatibus blanditiis aut exercitationem quae dolore sunt veniam accusamus velit, alias nobis. Hic!</p>
        </div>
        {/* center section */}
        <div>
            <p className='text-xl font-medium mb-5'>Company</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        {/* right section */}
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>5464575678</li>
                <li>asdskndfk@gmail.com</li>
            </ul>
        </div>
        <div>
            {/* ---copyright--- */}
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2025@ - All rights reserved</p>
        </div>
    </div>
  )
}

export default footer