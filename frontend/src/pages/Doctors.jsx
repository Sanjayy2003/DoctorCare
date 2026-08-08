import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'

const Doctors = () => {

  const { speciality } = useParams()

  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div className='animate-fade-in-up'>
      <p className='text-gray-500 font-medium'>Browse through the doctors specialist.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        <button onClick={() => setShowFilter(!showFilter)} className={`py-2 px-4 border rounded-xl text-sm transition-all sm:hidden font-medium ${showFilter ? 'bg-gradient-primary text-white border-transparent' : 'border-gray-200 text-gray-600'}`}>Filters</button>
        <div className={`flex-col gap-3 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          {['General physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist'].map((spec) => (
            <p key={spec}
              onClick={() => speciality === spec ? navigate('/doctors') : navigate(`/doctors/${spec}`)}
              className={`w-[94vw] sm:w-auto pl-4 py-2.5 pr-16 rounded-xl cursor-pointer transition-all duration-300 font-medium ${
                speciality === spec
                  ? 'bg-gradient-primary text-white shadow-glow border border-transparent'
                  : 'border border-gray-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary'
              }`}
            >{spec}</p>
          ))}
        </div>
        <div className='w-full grid grid-cols-auto gap-4 gap-y-6'>
          {filterDoc.map((item, index) => (
            <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='doctor-card' key={index}
              style={{animation: 'fadeInUp 0.4s ease-out forwards', animationDelay: `${index * 60}ms`, opacity: 0}}>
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
    </div>
  )
}

export default Doctors