import React from 'react'
import { assets } from '../assets/assets'
import Aos from 'aos'
import 'aos/dist/aos.css'

const Navbar = () => {
  // Initialize AOS for animations
  React.useEffect(() => {
    Aos.init({ duration: 1000 })
  }, [])

  return (
    <div className="absolute top-0 left-0 w-full z-10" data-aos="fade-down">
      <div className='mx-auto flex justify-between items-center py-10 px-6 md:px-20 lg:px-32'>
          <img src={assets.logo} alt="" className='w-20 cursor-pointer'/>
          <ul className='hidden md:flex gap-8 items-center'>
              <a href="#Login" className='cursor-pointer font-bold text-white'>Login</a>
              <a href="#getstarted" className='cursor-pointer rounded-3xl px-3 py-3 bg-[#ffd166] text-[#6e2592] font-bold hover:text-[#ffd166] hover:bg-[#6e2592]'>Get Started</a>
          </ul>
      </div> 
    </div>
  )
}

export default Navbar
