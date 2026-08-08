import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm animate-fade-in-up'>

        <div>
          <img className='mb-5 w-40' src={assets.logo} alt="" />
          <p className='w-full md:w-2/3 text-gray-500 leading-6'>DoctorCare is a modern healthcare appointment platform that simplifies the process of booking appointments with trusted medical professionals. Built with care for patients and providers alike.</p>
        </div>

        <div>
          <p className='text-xl font-semibold mb-5 font-inter gradient-text'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-500'>
            <li className='hover:text-primary hover:translate-x-1 transition-all duration-300 cursor-pointer'>Home</li>
            <li className='hover:text-primary hover:translate-x-1 transition-all duration-300 cursor-pointer'>About us</li>
            <li className='hover:text-primary hover:translate-x-1 transition-all duration-300 cursor-pointer'>Delivery</li>
            <li className='hover:text-primary hover:translate-x-1 transition-all duration-300 cursor-pointer'>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-semibold mb-5 font-inter gradient-text'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-500'>
            <li className='hover:text-primary transition-colors duration-300'>+91-8250957026</li>
            <li className='hover:text-primary transition-colors duration-300'>deepsambhav@gmail.com</li>
          </ul>
        </div>

      </div>

      <div>
        <div className='h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent'></div>
        <p className='py-5 text-sm text-center text-gray-400'>Copyright 2025 @ DoctorCare.com - All Right Reserved.</p>
      </div>

    </div>
  )
}

export default Footer
