import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
const RelatedDoctors = ({ speciality, docId }) => {

    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    const [relDoc, setRelDoc] = useState([])

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
            setRelDoc(doctorsData)
        }
    }, [doctors, speciality, docId])

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-[#262626]'>
            <h1 className='text-3xl font-semibold font-inter animate-fade-in-up'>
                Related <span className='gradient-text'>Doctors</span>
            </h1>
            <p className='sm:w-1/3 text-center text-sm text-gray-500 animate-fade-in-up opacity-0' style={{animationDelay: '100ms', animationFillMode: 'forwards'}}>Simply browse through our extensive list of trusted doctors.</p>
            <div className='section-divider mt-2'></div>
            <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
                {relDoc.map((item, index) => (
                    <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='doctor-card' key={index}
                        style={{animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: `${index * 80 + 200}ms`, opacity: 0}}>
                        <div className='overflow-hidden'>
                            <img className='bg-indigo-50/80 w-full' src={item.image} alt="" />
                        </div>
                        <div className='p-4'>
                            <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-emerald-500' : "text-gray-500"}`}>
                                <div className='relative'>
                                    <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-emerald-500' : "bg-gray-500"}`}></p>
                                    {item.available && <p className='w-2 h-2 rounded-full bg-emerald-500 absolute top-0 left-0 pulse-green'></p>}
                                </div>
                                <p className='font-medium'>{item.available ? 'Available' : "Not Available"}</p>
                            </div>
                            <p className='text-[#262626] text-lg font-semibold mt-1'>{item.name}</p>
                            <p className='text-gray-400 text-sm'>{item.speciality}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RelatedDoctors