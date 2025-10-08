import React from 'react'

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>Us</span></p>
      </div>

      <div className='my-19 flex flex-col md:flex-row gap-12'>
        <img className='w-full max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:gap-2/4 text-sm text-gray-600'>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores blanditiis odio quidem. Vitae debitis voluptatum molestiae tempore repellat voluptates molestias harum, provident nemo animi mollitia soluta nobis consectetur, rerum cum!
          Cumque placeat maiores et voluptas expedita, nesciunt deserunt consectetur dignissimos at in quod cum corporis temporibus mollitia ad repellendus aspernatur fugiat quia? Saepe amet accusantium, esse ipsa minima libero laudantium.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed distinctio fugit pariatur laborum, animi ratione ipsam veniam dolore nostrum eveniet asperiores iste obcaecati dolores ipsa minima reprehenderit omnis. Laudantium, soluta.</p>
          <b  className='text-gray-800'>Our Vision</b>
          <p></p>
        </div>
      </div>
      <div>
        <p>Why <span className='text-gray-700 font-semibold'>Choose Us?</span></p>
      </div>
      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md: px-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-ponter'>
          <b>Experience</b>
          <p>lorem</p>
        </div>
        <div className='border px-10 md: px-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-ponter'>
          <b>Convineience</b>
          <p>lorem</p>
        </div>
        <div className='border px-10 md: px-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-ponter'>
          <b>Personalization</b>
          <p>lorem</p>
        </div>
      </div>
      
    </div>
  )
}

export default About