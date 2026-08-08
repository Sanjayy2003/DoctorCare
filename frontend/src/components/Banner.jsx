import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {

    const navigate = useNavigate()

    return (
        <div className='flex bg-gradient-primary rounded-2xl px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10 relative overflow-hidden'>

            {/* Floating decorative elements */}
            <div className='absolute top-6 right-20 w-20 h-20 bg-white/10 rounded-full animate-float'></div>
            <div className='absolute bottom-10 left-10 w-14 h-14 bg-white/5 rounded-full animate-float-slow'></div>
            <div className='absolute top-1/2 right-1/3 w-8 h-8 bg-white/10 rounded-full animate-bounce-gentle'></div>

            {/* Dot pattern */}
            <div className='absolute inset-0 opacity-10' style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
                backgroundSize: '25px 25px'
            }}></div>

            {/* ------- Left Side ------- */}
            <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5 relative z-10'>
                <div className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-white font-inter'>
                    <p className='animate-fade-in-left'>Book Appointment</p>
                    <p className='mt-4 animate-fade-in-left opacity-0' style={{animationDelay: '200ms', animationFillMode: 'forwards'}}>With 100+ Trusted Doctors</p>
                </div>
                <button onClick={() => { navigate('/login'); scrollTo(0, 0) }} className='bg-white text-sm sm:text-base text-gray-700 px-8 py-3 rounded-full mt-6 hover:shadow-glow hover:scale-105 transition-all duration-300 font-medium animate-fade-in-left opacity-0' style={{animationDelay: '400ms', animationFillMode: 'forwards'}}>Create account</button>
            </div>

            {/* ------- Right Side ------- */}
            <div className='hidden md:block md:w-1/2 lg:w-[370px] relative z-10'>
                <img className='w-full absolute bottom-0 right-0 max-w-md animate-fade-in-right opacity-0' style={{animationDelay: '300ms', animationFillMode: 'forwards'}} src={assets.appointment_img} alt="" />
            </div>
        </div>
    )
}

export default Banner