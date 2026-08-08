import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-4 py-16 text-[#262626]'>
            <h1 className='text-3xl font-semibold font-inter animate-fade-in-up'>
                Find by <span className='gradient-text'>Speciality</span>
            </h1>
            <p className='sm:w-1/3 text-center text-sm text-gray-500 animate-fade-in-up opacity-0' style={{animationDelay: '100ms', animationFillMode: 'forwards'}}>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
            <div className='section-divider mt-2 animate-fade-in-up opacity-0' style={{animationDelay: '200ms', animationFillMode: 'forwards'}}></div>
            <div className='flex sm:justify-center gap-4 pt-5 w-full overflow-scroll '>
                {specialityData.map((item, index) => (
                    <Link to={`/doctors/${item.speciality}`} onClick={() => scrollTo(0, 0)} className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 group' key={index}
                        style={{animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: `${index * 100 + 300}ms`, opacity: 0}}>
                        <div className='w-16 sm:w-24 mb-2 p-3 rounded-2xl bg-white/80 shadow-card group-hover:shadow-card-hover group-hover:-translate-y-2 transition-all duration-400 border border-indigo-50 group-hover:border-primary/20'>
                            <img className='w-full' src={item.image} alt="" />
                        </div>
                        <p className='font-medium text-gray-600 group-hover:text-primary transition-colors duration-300'>{item.speciality}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SpecialityMenu